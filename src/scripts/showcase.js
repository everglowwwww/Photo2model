'use strict';

(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const pad = value => String(value).padStart(2, '0');
  const wrap = (i, count) => (i + count) % count;
  const catalog = window.P2M_LIBRARY.cases;
  const photos = ['hotdog', 'restaurant', 'crossroads', 'ruins'].map(id => catalog.find(photo => photo.id === id));
  const { finishes, presentations: scenes } = window.P2M_DATA;
  const asset = (photo, suffix = '') => '../assets/showcase/' + photo.id + suffix + '.webp';
  const variant = (photo, finish, scene) => '../' + photo.outputs[finish.id + ':' + scene.id];
  const label = (button, text) => {
    button.title = text;
    button.setAttribute('aria-label', text);
  };

  // User-controlled motion also applies to autoplay and the paper feed.
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let motion = !reduce.matches;
  const animate = (element, frames, duration, delay = 0, easing = 'cubic-bezier(.2,.75,.25,1)') => {
    if (!motion) return Promise.resolve();
    return element.animate(frames, { duration, delay, easing, fill: 'backwards' }).finished.catch(() => {});
  };
  function setMotion(enabled) {
    motion = enabled;
    document.documentElement.classList.toggle('still', !motion);
    $('#motion use').setAttribute('href', motion ? '#pause' : '#play');
    label($('#motion'), motion ? '暂停动效' : '开启动效');
    if (!motion) {
      document.getAnimations().forEach(animation => animation.cancel());
      pair.style.removeProperty('--rx');
      pair.style.removeProperty('--ry');
    }
    wantsPlay = motion && step === -1;
    syncReel();
  }
  $('#motion').onclick = () => setMotion(!motion);
  reduce.addEventListener('change', () => setMotion(!reduce.matches));

  // Both prints are independent buttons. A swipe changes the pair, a tap opens the light table.
  const pair = $('#pair');
  const papers = all('.paper');
  let page = 0;
  function turn(delta) {
    page = wrap(page + delta, photos.length);
    const item = photos[page];
    $('.board').classList.toggle('landscape', item.id !== 'hotdog');
    $('#index').textContent = pad(page + 1);
    $('#subject').textContent = item.title;
    $('#year').textContent = item.date ? 'NYC, ' + item.date.slice(0,4) : 'No. ' + pad(page + 1);
    $('#stamp').textContent = 'PRINT ' + pad(page + 1);
    papers.forEach((paper, i) => {
      const image = paper.querySelector('img');
      image.src = asset(item, i ? '-print' : '');
      image.alt = item.title + (i ? '微缩成片' : '原照');
      label(paper, '放大' + image.alt);
      paper.getAnimations().forEach(a => a.cancel());
      animate(paper, [
        { translate: (delta * 16) + '% -6%', rotate: (delta * 5) + 'deg', opacity: 0 },
        { translate: '0 0', rotate: '0deg', opacity: 1 }
      ], 470, 70 * i);
    });
  }
  all('[data-step]').forEach(button => {
    button.onclick = () => turn(+button.dataset.step);
  });
  function arrows(container, change) {
    container.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        change(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
  }
  arrows($('.portfolio'), turn);
  pair.onpointermove = event => {
    if (!motion || event.pointerType !== 'mouse') return;
    const rect = pair.getBoundingClientRect();
    pair.style.setProperty('--ry', ((event.clientX - rect.left) / rect.width - .5) * 6 + 'deg');
    pair.style.setProperty('--rx', (.5 - (event.clientY - rect.top) / rect.height) * 6 + 'deg');
  };
  pair.onpointerleave = () => {
    pair.style.removeProperty('--rx');
    pair.style.removeProperty('--ry');
  };
  papers.forEach(paper => {
    let drag;
    let moved = false;
    const offset = (x, y) => {
      paper.style.setProperty('--dx', x + 'px');
      paper.style.setProperty('--dy', y + 'px');
    };
    paper.onpointerdown = event => {
      if (event.button !== 0 || !event.isPrimary) return;
      moved = false;
      drag = { x: event.clientX, y: event.clientY, id: event.pointerId };
      paper.setPointerCapture(event.pointerId);
    };
    paper.onpointermove = event => {
      if (drag && drag.id === event.pointerId) {
        const x = event.clientX - drag.x;
        const y = event.clientY - drag.y;
        if (Math.hypot(x,y) > 6) moved = true;
        if (moved) {
          offset(x, y * .5);
          paper.classList.add('drag');
        }
      } else if (motion) {
        const rect = paper.getBoundingClientRect();
        paper.style.setProperty('--x', (event.clientX - rect.left) * 100 / rect.width + '%');
        paper.style.setProperty('--y', (event.clientY - rect.top) * 100 / rect.height + '%');
      }
    };
    paper.onpointerup = paper.onlostpointercapture = event => {
      if (!drag || drag.id !== event.pointerId) return;
      const x = event.clientX - drag.x;
      drag = null;
      paper.classList.remove('drag');
      offset(0,0);
      if (event.type === 'pointerup' && Math.abs(x) > 38) turn(x < 0 ? 1 : -1);
    };
    paper.onclick = event => {
      if (event.detail && moved) return;
      showPhoto(photos[page], finishes[3], scenes[0], paper.dataset.side === 'original');
    };
  });

  // The short film shows direct printing. Manual steps show the longer route through the form.
  const reel = $('#reel');
  const film = $('#cinema video');
  const still = $('#still');
  const steps = all('#steps button');
  const views = [
    [['source','原照夹']],
    [['finish','制作状态'], ['scene','呈现场景']],
    [['preview','确认冲印']],
    [['compare','原照对比'], ['archive','收藏夹']]
  ];
  let step = -1;
  let frame = 0;
  let inView = false;
  let wantsPlay = motion;
  const detail = $('#detailStep');
  function reflectPlayer() {
    const playing = !reel.paused;
    const action = playing ? '暂停预览' : '播放预览';
    $('.monitor').classList.toggle('playing', playing);
    $('#resume').textContent = action;
    $('#screenPlay use').setAttribute('href', playing ? '#pause' : '#play');
    label($('#screenPlay'), action);
    label($('.hardware.run'), action);
  }
  function syncReel() {
    if (inView && wantsPlay && !document.hidden && !$('dialog[open]')) {
      reel.play().catch(reflectPlayer);
    } else {
      reel.pause();
    }
    reflectPlayer();
  }
  function selectStep(index, sub = 0) {
    step = index;
    frame = sub;
    wantsPlay = false;
    syncReel();
    steps.forEach((button, i) => button.setAttribute('aria-pressed', step === i));
    const [file, title] = views[step][frame];
    still.src = '../展示素材/作品集接入/photo2model/' + file + '.webp';
    still.alt = title;
    still.hidden = false;
    detail.hidden = views[step].length === 1;
    if (!detail.hidden) detail.textContent = '看' + views[step][1 - frame][1];
    $('#monitorLabel').textContent = pad(step + 1) + ' · ' + title;
    animate(still, [{opacity:.25}, {opacity:1}], 350);
  }
  function advance(delta) {
    selectStep(step === -1 ? (delta > 0 ? 0 : steps.length - 1) : wrap(step + delta, steps.length));
  }
  steps.forEach((button, i) => {
    button.onclick = () => {
      selectStep(i);
      if (matchMedia('(max-width:860px)').matches) $('.monitor').scrollIntoView({ block:'center' });
    };
  });
  arrows($('.tour-content'), advance);
  detail.onclick = () => selectStep(step, 1 - frame);
  $('.hardware.prev').onclick = () => advance(-1);
  $('.hardware.next').onclick = () => advance(1);
  $('#screenPlay').onclick = $('.hardware.run').onclick = $('#resume').onclick = () => {
    wantsPlay = reel.paused;
    step = -1;
    still.hidden = detail.hidden = true;
    steps.forEach(button => button.setAttribute('aria-pressed', false));
    $('#monitorLabel').textContent = '拖入直印';
    syncReel();
  };
  reel.onplay = reel.onpause = reflectPlayer;
  document.addEventListener('visibilitychange', syncReel);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncReel();
  }).observe($('.screen'));
  all('[data-film]').forEach(button => {
    button.onclick = () => {
      $('#cinema').showModal();
      syncReel();
      film.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
    };
  });
  all('dialog').forEach(dialog => {
    dialog.querySelector('.close').onclick = () => dialog.close();
    dialog.onclick = event => {
      if (event.target === dialog) dialog.close();
    };
    dialog.onclose = () => {
      if (dialog === $('#cinema')) {
        film.pause();
        film.currentTime = 0;
      }
      syncReel();
    };
  });

  // Only load the full-resolution files on demand.
  const zoom = $('.zoom');
  const glass = $('.glass');
  const large = $('#large');
  const lightbox = $('#lightbox');
  let display;
  function moveLens(event, image = large, lensElement = glass) {
    const rect = image.getBoundingClientRect();
    const width = image.clientWidth;
    const height = image.clientHeight;
    const x = event ? Math.min(width, Math.max(0, (event.clientX - rect.left) * width / rect.width)) : width / 2;
    const y = event ? Math.min(height, Math.max(0, (event.clientY - rect.top) * height / rect.height)) : height / 2;
    const k = 2.4;
    const r = lensElement.offsetWidth / 2;
    const cx = Math.max(r, Math.min(width - r, x));
    const cy = Math.max(r, Math.min(height - r, y));
    lensElement.style.left = cx + 'px';
    lensElement.style.top = cy + 'px';
    lensElement.style.backgroundSize = width*k + 'px ' + height*k + 'px';
    lensElement.style.backgroundPosition = (r - 5 - cx - (k-1)*x) + 'px ' + (r - 5 - cy - (k-1)*y) + 'px';
  }
  function lens(on, event) {
    zoom.setAttribute('aria-pressed', on);
    $('#magnify').setAttribute('aria-pressed', on);
    if (on) moveLens(event);
  }
  const magnified = () => zoom.getAttribute('aria-pressed') === 'true';
  zoom.onclick = event => lens(!magnified(), event.detail ? event : null);
  zoom.onpointermove = event => {
    if (magnified()) moveLens(event);
  };
  $('#magnify').onclick = () => lens(!magnified());
  window.addEventListener('resize', () => {
    if (lightbox.open && magnified()) moveLens();
  });
  function updateLightbox() {
    const { photo, finish, scene, original } = display;
    const print = variant(photo,finish,scene);
    const caption = photo.title + (original ? ' · 原照' : ' · 微缩成片');
    $('#bigTitle').textContent = caption;
    $('#credit').textContent = original ? photo.subtitle : finish.label + ' · ' + scene.label;
    $('#flip').textContent = original ? '对照成片' : '对照原照';
    $('#downloadImage').href = print;
    $('#downloadImage').hidden = original;
    large.alt = caption;
    large.src = original ? '../' + photo.source : print;
    glass.style.backgroundImage = 'url("' + large.src + '")';
    large.onload = () => {
      if (magnified()) moveLens();
    };
  }
  function showPhoto(photo, finish, scene, original) {
    display = { photo, finish, scene, original };
    lens(false);
    updateLightbox();
    lightbox.showModal();
    syncReel();
  }
  $('#flip').onclick = () => {
    display.original = !display.original;
    updateLightbox();
  };

  // A print always belongs to one immutable library combination while the carriage is moving.
  const selection = { photos:0, finishes:3, scenes:0 };
  const options = { photos, finishes, scenes };
  const short = { finishes:['素组','底漆','上色','旧化'], scenes:['地台','单体','工作台','模型盒'] };
  const sample = $('#sample');
  const result = $('#result');
  const controls = $('#controls');
  const press = $('.press');
  const status = $('#status');
  const take = $('#take');
  function current() {
    return [photos[selection.photos], finishes[selection.finishes], scenes[selection.scenes]];
  }
  function refresh() {
    const [photo, finish, scene] = current();
    press.classList.remove('developed');
    press.classList.toggle('portrait', photo.id === 'hotdog');
    for (const key of Object.keys(options)) {
      all('#' + key + ' button').forEach((button, i) => button.setAttribute('aria-pressed', selection[key] === i));
    }
    $('#chosen').textContent = photo.title;
    $('#readFinish').textContent = finish.label;
    $('#readScene').textContent = scene.label;
    const source = $('#sample img');
    source.onload = () => press.style.setProperty('--ratio',source.naturalWidth/source.naturalHeight);
    source.src = asset(photo);
    $('#sample img').alt = photo.title + '原照';
    sample.hidden = false;
    result.hidden = take.hidden = true;
    status.textContent = '点击相纸放大原照';
  }
  function choose(key, i) {
    if (controls.disabled || selection[key] === i) return;
    selection[key] = i;
    refresh();
    const target = key === 'photos' ? sample : $('.readout');
    animate(target, [{ opacity:.15, translate:'0 10%' },{ opacity:1, translate:'0 0' }], 320);
  }
  for (const [key, items] of Object.entries(options)) {
    items.forEach((item, i) => {
      const button = document.createElement('button');
      if (key === 'photos') {
        button.className = 'thumb';
        const img = new Image();
        img.loading = 'lazy';
        img.src = asset(item);
        img.alt = item.title;
        button.append(img);
      } else {
        button.className = 'key';
        button.textContent = short[key][i];
        label(button, item.label);
      }
      button.onclick = () => choose(key, i);
      $('#' + key).append(button);
    });
  }
  $('.finish').onclick = () => choose('finishes', wrap(selection.finishes + 1, finishes.length));
  $('.place').onclick = () => choose('scenes', wrap(selection.scenes + 1, scenes.length));
  $('.intro a[href="#lab"]').onclick = () => choose('photos', page);
  $('#inspect').onclick = result.onclick = () => showPhoto(...current(), false);
  sample.onclick = () => showPhoto(...current(), true);
  async function printPhoto() {
    if (controls.disabled) return;
    const [photo,finish,scene] = current();
    const path = variant(photo,finish,scene);
    const image = $('#result img');
    const lock = state => {
      controls.disabled = state;
      all('.on-body, .proof').forEach(button => { button.disabled = state; });
      press.setAttribute('aria-busy', state);
    };
    lock(true);
    if (matchMedia('(max-width:860px)').matches) press.scrollIntoView({ block:'center' });
    refresh();
    status.textContent = '正在取出样片…';
    try {
      image.alt = [photo.title, finish.label, scene.label].join(' · ');
      image.src = path;
      await image.decode();
      status.textContent = '冲印中…';
      press.classList.add('busy');
      await animate(sample, [{transform:'translateY(0)'},{transform:'translateY(102%)'}], 1100, 0, 'ease-in');
      sample.hidden = true;
      result.hidden = false;
      await animate(result, [{transform:'translateY(-102%)'},{transform:'translateY(0)'}], 1650, 220, 'steps(30,end)');
      press.classList.remove('busy');
      press.classList.add('developed');
      await animate($('.outlet'), [{transform:'none'}, {transform:getComputedStyle($('.outlet')).transform}], 620, 90);
      $('#save').href = path;
      take.hidden = false;
      status.textContent = '冲印完成';
    } catch {
      refresh();
      status.textContent = '样片未能载入，请重新冲印。';
    } finally {
      press.classList.remove('busy');
      lock(false);
    }
  }
  $('#print').onclick = $('.start').onclick = printPhoto;
  refresh();
  setMotion(motion);

  // Keep one variable fixed in each comparison, using lightweight copies until a print opens.
  const switches = all('.switch button');
  function contactSheet(shop, changed = false) {
    const sheet = $('#prints');
    const photo = photos[shop ? 1 : 0];
    const legend = shop ? '留意店门口的灯柱，右边还藏着一张脸。' : '从素组到旧化，看看伞面的字迹和车轮上的磨痕。';
    $('#gallery-title').textContent = shop ? '一家小店，四种场景。' : '一辆餐车，四种涂装。';
    $('#annotation').textContent = legend;
    switches.forEach((button,i) => button.setAttribute('aria-pressed', shop === Boolean(i)));
    sheet.classList.toggle('shop', shop);
    sheet.replaceChildren();
    (shop ? scenes : finishes).forEach((item, i) => {
      const card = document.createElement('button');
      card.className = 'swatch';
      card.innerHTML = '<span class="emulsion"><img loading="lazy" alt="" draggable="false"><span class="glass"></span></span>' +
        '<span class="caption"><span></span><small></small></span>';
      const image = card.querySelector('img');
      const loupe = card.querySelector('.glass');
      image.src = (shop ? i === 0 : i === 3) ? asset(photo, '-print') : asset(item);
      card.querySelector('.caption span').textContent = item.label;
      card.querySelector('small').textContent = pad(i + 1);
      card.onfocus = card.onpointerenter = () => {
        $('#annotation').textContent = item.description;
      };
      card.onblur = card.onpointerleave = () => {
        $('#annotation').textContent = legend;
      };
      image.onpointerenter = image.onpointermove = event => {
        if (event.pointerType !== 'mouse') return;
        if (!loupe.style.backgroundImage) loupe.style.backgroundImage = 'url("' + image.src + '")';
        moveLens(event, image, loupe);
      };
      card.onclick = () => showPhoto(photo, shop ? finishes[3] : item, shop ? item : scenes[0], false);
      sheet.append(card);
      if (changed) animate(card, [{opacity:0,translate:'0 12%',rotate:'6deg'},{opacity:1,translate:'0 0',rotate:'0deg'}], 460, i*60);
    });
  }
  switches.forEach((button,i) => {
    button.onclick = () => {
      if (button.getAttribute('aria-pressed') === 'false') contactSheet(Boolean(i), true);
    };
  });
  contactSheet(false);

  // Stage each object once. Returning to a section preserves its current state.
  const enter = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      enter.unobserve(entry.target);
      animate(entry.target, [{ opacity:0, translate:'0 36px' }, { opacity:1, translate:'0 0' }], 780);
    }
  }, { threshold:.08 });
  all('.monitor, .form-sheet, .press, #prints, .questions, .closing').forEach(item => enter.observe(item));
})();
