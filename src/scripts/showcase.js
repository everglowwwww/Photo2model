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
  function tap(button) {
    animate(button, [
      { backgroundColor:'#20100042', boxShadow:'inset 0 3px 5px #150a03b8' },
      { backgroundColor:'#fff8dc36', boxShadow:'inset 0 0 0 #150a0300' },
      { backgroundColor:'transparent' }
    ], 240);
  }
  function setMotion(enabled, initial = false) {
    motion = enabled;
    if (!initial) document.documentElement.classList.add('entered');
    document.documentElement.classList.toggle('still', !motion);
    $('#motion use').setAttribute('href', motion ? '#pause' : '#play');
    label($('#motion'), motion ? '暂停动效' : '开启动效');
    if (!motion) {
      document.getAnimations().forEach(animation => animation.cancel());
      cancelDrag?.();
    }
    wantsPlay = motion && step === -1;
    syncReel();
  }
  $('#motion').onclick = () => setMotion(!motion);
  reduce.addEventListener('change', () => setMotion(!reduce.matches));

  // One captured pointer at a time. A drag never also activates the button under it.
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
  let cancelDrag;
  function draggable(button, handlers) {
    let moved = false;
    button.addEventListener('pointerdown', start => {
      if (!start.isPrimary || start.button !== 0 || cancelDrag || button.disabled) return;
      moved = false;
      if (handlers.mouseOnly && start.pointerType !== 'mouse') return;
      const id = start.pointerId;
      button.setPointerCapture(id);
      const controller = new AbortController();
      const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: controller.signal });
      const finish = event => {
        if (event && event.pointerId !== id) return;
        controller.abort();
        cancelDrag = null;
        if (button.hasPointerCapture(id)) button.releasePointerCapture(id);
        if (moved) handlers.end(event?.type === 'pointerup' ? event : null);
      };
      cancelDrag = () => finish(null);
      listen(button, 'pointermove', event => {
        if (event.pointerId !== id) return;
        const x = event.clientX - start.clientX;
        const y = event.clientY - start.clientY;
        if (!moved && Math.hypot(x, y) < 6) return;
        if (!moved) handlers.start?.(start);
        moved = true;
        handlers.move(x, y, event);
      });
      for (const type of ['pointerup','pointercancel','lostpointercapture']) listen(button, type, finish);
      listen(window, 'blur', cancelDrag);
      listen(window, 'pagehide', cancelDrag);
      listen(document, 'visibilitychange', cancelDrag);
      listen(document, 'keydown', event => { if (event.key === 'Escape') finish(null); });
    });
    button.addEventListener('click', event => {
      if (event.detail && moved) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
  }

  const pair = $('#pair');
  const papers = all('.paper');
  const pageKeys = all('[data-step]');
  let page = 0;

  // Freeze the outgoing sheets at the actual release point while the next two land.
  function leavePair(delta) {
    $('.departing')?.remove();
    if (!motion) return;
    const copy = pair.cloneNode(true);
    copy.inert = true;
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach(item => item.removeAttribute('id'));
    copy.classList.add('departing');
    [...copy.children].forEach((sheet, i) => {
      const style = getComputedStyle(papers[i]);
      sheet.style.transform = style.transform;
      sheet.style.boxShadow = style.boxShadow;
      sheet.style.zIndex = style.zIndex;
    });
    pair.after(copy);
    animate(copy, [
      {opacity:1, translate:'0 0', rotate:'0deg'},
      {opacity:0, translate: (-delta * 21) + '% -5%', rotate: (-delta * 8) + 'deg'}
    ], 285).then(() => copy.remove());
  }
  function turn(delta) {
    leavePair(delta);
    cancelDrag?.();
    page = wrap(page + delta, photos.length);
    const item = photos[page];
    pair.classList.toggle('landscape', item.id !== 'hotdog');
    $('#index').textContent = pad(page + 1);
    $('#subject').textContent = item.title;
    $('#year').textContent = item.date ? 'NYC, ' + item.date.slice(0,4) : 'No. ' + pad(page + 1);
    $('#stamp').textContent = 'PRINT ' + pad(page + 1);
    papers.forEach((paper, i) => {
      const image = paper.querySelector('img');
      image.src = asset(item, i ? '-print' : '');
      image.alt = item.title + (i ? '模型照' : '原照');
      paper.setAttribute('aria-label', '放大' + image.alt);
      paper.getAnimations().forEach(a => a.cancel());
      animate(paper, [
        { translate: (delta * 26) + '% -9%', rotate: (delta * 8) + 'deg', scale:1.06, opacity:0 },
        { translate: (-delta * 1.5) + '% 1%', rotate: (-delta * 1.2) + 'deg', scale:1, opacity:1, offset:.75 },
        { translate:'0 0', rotate:'0deg', scale:1, opacity:1 }
      ], 505, 52 + 68 * i);
    });
    animate($('#index'), [{ translate:'0 ' + delta*65 + '%', opacity:0 }, { translate:'0 0', opacity:1 }], 310);
    animate($('#stamp'), [{ opacity:0, scale:1.5 }, { opacity:1, scale:.9, offset:.62 }, { scale:1 }], 210, 430);
  }
  pageKeys.forEach(button => {
    button.onclick = () => turn(+button.dataset.step);
  });
  function arrows(container, change) {
    container.addEventListener('keydown', event => {
      if (event.target.matches('input')) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        change(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });
  }
  arrows($('.portfolio'), turn);
  papers.forEach(paper => {
    let direction = 0;
    let threshold;
    function relax() {
      for (const key of ['--pitch','--yaw','--x','--y']) paper.style.removeProperty(key);
    }
    paper.onpointerleave = relax;
    paper.onpointermove = event => {
      if (!motion || cancelDrag || event.pointerType !== 'mouse') return;
      const rect = paper.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      paper.style.setProperty('--pitch', (y - .5) * 11 + 'deg');
      paper.style.setProperty('--yaw', (.5 - x) * 11 + 'deg');
      paper.style.setProperty('--x', x * 100 + '%');
      paper.style.setProperty('--y', y * 100 + '%');
    };
    draggable(paper, {
      start() {
        relax();
        threshold = clamp(pair.clientWidth * .08, 30, 56);
        pair.classList.add('lifting');
        paper.classList.add('drag');
      },
      move(x, y) {
        direction = Math.abs(x) >= threshold && Math.abs(x) > Math.abs(y) * .75 ? -Math.sign(x) : 0;
        pageKeys.forEach(key => key.classList.toggle('ready', direction === +key.dataset.step));
        paper.style.setProperty('--dx', x + 'px');
        paper.style.setProperty('--dy', clamp(y, -90, 90) + 'px');
        paper.style.setProperty('--roll', clamp(x / 19, -11, 11) + 'deg');
      },
      end(event) {
        if (event && direction) turn(direction);
        direction = 0;
        pair.classList.remove('lifting');
        pageKeys.forEach(key => key.classList.remove('ready'));
        paper.classList.remove('drag');
        for (const key of ['--dx','--dy','--roll']) paper.style.removeProperty(key);
      }
    });
    paper.onclick = () => showPhoto(photos[page], finishes[3], scenes[0], paper.dataset.side === 'original', paper);
  });

  // The muted preview and sound-on trailer share a source. Steps use real workbench stills.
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
  const seek = $('#seek');
  let scrubbing = false;
  function showTime() {
    seek.style.setProperty('--elapsed', seek.valueAsNumber / Number(seek.max) * 100 + '%');
    $('#timecode').textContent = '00:' + pad(Math.floor(seek.valueAsNumber));
    seek.setAttribute('aria-valuetext', seek.value + ' 秒');
  }
  reel.onloadedmetadata = () => { seek.max = reel.duration; };
  reel.ontimeupdate = () => {
    if (scrubbing) return;
    seek.value = reel.currentTime;
    showTime();
  };
  seek.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    scrubbing = true;
    seek.setPointerCapture(event.pointerId);
    reel.pause();
  };
  seek.oninput = () => {
    showTime();
    reel.currentTime = seek.valueAsNumber;
  };
  seek.onlostpointercapture = () => {
    scrubbing = false;
    syncReel();
  };
  $('.screen').onpointermove = event => {
    if (!motion || event.pointerType !== 'mouse' || scrubbing) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--shine', (event.clientX - rect.left) + 'px ' + (event.clientY - rect.top) + 'px');
  };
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
    if (inView && wantsPlay && !scrubbing && !document.hidden && !$('dialog[open]')) {
      reel.play().catch(reflectPlayer);
    } else {
      reel.pause();
    }
    reflectPlayer();
  }
  function selectStep(index, sub = 0, direction = index < step ? -1 : 1) {
    step = index;
    frame = sub;
    wantsPlay = false;
    syncReel();
    steps.forEach((button, i) => button.setAttribute('aria-pressed', step === i));
    const [file, title] = views[step][frame];
    still.src = '../展示素材/作品集接入/photo2model/' + file + '.webp';
    still.alt = title;
    still.hidden = false;
    $('.transport').hidden = true;
    detail.hidden = views[step].length === 1;
    if (!detail.hidden) detail.textContent = '看' + views[step][1 - frame][1];
    $('#monitorLabel').textContent = pad(step + 1) + ' · ' + title;
    animate(still, [
      { opacity:.65, clipPath:'inset(0 0 96%)' },
      { opacity:1, clipPath:'inset(0 0 0)' }
    ], 255);
    tap($(direction > 0 ? '.hardware.next' : '.hardware.prev'));
  }
  function advance(delta) {
    selectStep(step === -1 ? (delta > 0 ? 0 : steps.length - 1) : wrap(step + delta, steps.length), 0, delta);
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
    $('.transport').hidden = false;
    tap($('.hardware.run'));
    steps.forEach(button => button.setAttribute('aria-pressed', false));
    $('#monitorLabel').textContent = '用照片，玩模型。';
    syncReel();
  };
  reel.onplay = reel.onpause = reflectPlayer;
  document.addEventListener('visibilitychange', syncReel);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncReel();
  }).observe($('.screen'));
  const walkthrough = film.getAttribute('src');
  const custom = $('#custom');
  function showCustom() {
    if (location.hash === '#custom') custom.open = true;
  }
  all('a[href="#custom"]').forEach(a => { a.onclick = () => { custom.open = true; }; });
  window.addEventListener('hashchange', showCustom);
  showCustom();
  all('[data-film]').forEach(button => {
    button.onclick = () => {
      const trailer = button.dataset.film === 'model';
      const source = trailer ? reel.getAttribute('src') : walkthrough;
      if (film.getAttribute('src') !== source) film.src = source;
      $('#cinema').setAttribute('aria-label', trailer ? '用照片，玩模型。' : '完整操作演示');
      film.setAttribute('aria-label', trailer ? '16 秒有声宣传片' : '42 秒操作影片，附中文字幕');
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
      if (dialog === $('#cinema') && !dialog.open) {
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
  let focalPoint = [.5,.5];
  function moveLens(event, image = large, lensElement = glass) {
    const width = image.clientWidth;
    const height = image.clientHeight;
    if (!width || !height) return;
    let [u, v] = focalPoint;
    if (event) {
      if (event.target === image) {
        // Local offsets follow the print even while it rotates out of the stack.
        u = event.offsetX / width;
        v = event.offsetY / height;
      } else {
        const rect = image.getBoundingClientRect();
        u = (event.clientX - rect.left) / rect.width;
        v = (event.clientY - rect.top) / rect.height;
      }
      u = clamp(u, 0, 1);
      v = clamp(v, 0, 1);
      if (image === large) focalPoint = [u,v];
    }
    const x = width*u;
    const y = height*v;
    const k = 2.4;
    const r = lensElement.offsetWidth / 2;
    const cx = clamp(x, r, width - r);
    const cy = clamp(y, r, height - r);
    const inset = r - lensElement.clientLeft;
    lensElement.style.setProperty('--cx', cx + 'px');
    lensElement.style.setProperty('--cy', cy + 'px');
    lensElement.style.backgroundSize = width*k + 'px ' + height*k + 'px';
    lensElement.style.backgroundPosition = (inset - cx - (k-1)*x) + 'px ' + (inset - cy - (k-1)*y) + 'px';
  }
  const comparison = $('#comparison');
  const wipe = $('#wipe');
  function updateCut() {
    const value = wipe.valueAsNumber;
    comparison.style.setProperty('--cut', value + '%');
    wipe.setAttribute('aria-valuetext', '原照 ' + value + '%，成片 ' + (100-value) + '%');
    comparison.querySelector('.left').hidden = value < 24;
    comparison.querySelector('.right').hidden = value > 76;
  }
  wipe.oninput = updateCut;
  function split(on) {
    comparison.hidden = !on;
    zoom.disabled = on;
    $('#split').setAttribute('aria-pressed', on);
    $('#split').textContent = on ? '退出对比' : '滑动对比';
    if (on) {
      lens(false);
      const { photo, finish, scene, original } = display;
      $('#other').src = original ? variant(photo,finish,scene) : '../' + photo.source;
      comparison.classList.toggle('source-first', original);
      wipe.value = 50;
      updateCut();
      wipe.focus({preventScroll:true});
      animate(comparison, [{opacity:0},{opacity:1}], 210);
    }
    $('#bigTitle').textContent = on ? display.photo.title + ' · 对比' : large.alt;
  }
  $('#split').onclick = () => split(comparison.hidden);
  function lens(on, event) {
    if (on && !comparison.hidden) split(false);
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
  new ResizeObserver(() => {
    if (lightbox.open && magnified()) moveLens();
  }).observe(large);
  function updateLightbox() {
    const { photo, finish, scene, original } = display;
    const print = variant(photo,finish,scene);
    const caption = photo.title + (original ? ' · 原照' : ' · 模型照');
    $('#bigTitle').textContent = caption;
    $('#credit').textContent = original ? photo.subtitle : finish.label + ' · ' + scene.label;
    $('#flip').textContent = original ? '对照成片' : '对照原照';
    $('#downloadImage').href = print;
    $('#downloadImage').style.visibility = original ? 'hidden' : 'visible';
    large.alt = caption;
    large.src = original ? '../' + photo.source : print;
    glass.style.backgroundImage = 'url("' + large.src + '")';
  }
  function showPhoto(photo, finish, scene, original, anchor) {
    display = { photo, finish, scene, original };
    focalPoint = [.5,.5];
    lens(false);
    split(false);
    updateLightbox();
    lightbox.showModal();
    syncReel();
    const rect = anchor.getBoundingClientRect();
    const x = rect.left + rect.width/2 - innerWidth/2;
    const y = rect.top + rect.height/2 - innerHeight/2;
    animate($('.light-wrap'), [
      {transform:'translate(' + x*.48 + 'px,' + y*.48 + 'px) rotate(' + x*.012 + 'deg) scale(.72)'},
      {transform:'none'}
    ], 370);
  }
  $('#flip').onclick = () => {
    split(false);
    display.original = !display.original;
    updateLightbox();
    animate(large, [{ opacity:.5 },{ opacity:1 }], 235);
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
    status.textContent = matchMedia('(hover:hover) and (min-width:861px)').matches
      ? '拖入原照直接冲印 · 点击相纸放大' : '点击相纸放大原照';
  }
  function choose(key, i) {
    if (controls.disabled || selection[key] === i) return;
    cancelDrag?.();
    selection[key] = i;
    refresh();
    if (key === 'photos') {
      animate(sample, [{ translate:'0 88%' },{ translate:'0 0' }], 400);
    } else {
      const finish = key === 'finishes';
      tap($(finish ? '.finish' : '.place'));
      animate($(finish ? '#readFinish' : '#readScene'), [
        { opacity:.1, transform:'rotateX(78deg) translateY(25%)' }, { opacity:1, transform:'none' }
      ], 310);
    }
  }
  // A dragged thumbnail is only a temporary paper copy. The selection changes on drop.
  function allowDrop(button, photo, index) {
    let carry;
    let ready;
    let previous;
    draggable(button, {
      mouseOnly:true,
      start() {
        carry = document.createElement('div');
        carry.className = 'carry';
        carry.setAttribute('aria-hidden','true');
        carry.style.width = (photo.id === 'hotdog' ? 106 : 155) + 'px';
        carry.append(button.querySelector('img').cloneNode());
        document.body.append(carry);
        button.classList.add('held');
        press.classList.add('loading');
        previous = status.textContent;
        take.hidden = true;
      },
      move(x, y, event) {
        const rect = press.getBoundingClientRect();
        ready = event.clientX > rect.left && event.clientX < rect.right && event.clientY > rect.top && event.clientY < rect.bottom;
        press.classList.toggle('accept', ready);
        const hint = ready ? '松手冲印 · ' + photo.title : '拖到绿色切割垫上';
        if (status.textContent !== hint) status.textContent = hint;
        const angle = motion ? clamp(x/42,-9,9) : 0;
        carry.style.transform = 'translate(' + event.clientX + 'px,' + event.clientY + 'px) translate(-50%,-50%) rotate(' + angle + 'deg)';
      },
      end(event) {
        button.classList.remove('held');
        press.classList.remove('loading','accept');
        status.textContent = previous;
        take.hidden = result.hidden;
        const from = carry.getBoundingClientRect();
        carry.remove();
        if (event && ready) {
          selection.photos = index;
          press.style.setProperty('--ratio',button.firstChild.naturalWidth/button.firstChild.naturalHeight);
          printPhoto(from);
        } else {
          animate(button, [{rotate:'4deg', scale:1.06},{rotate:'0deg', scale:1}], 260);
        }
      }
    });
  }
  for (const [key, items] of Object.entries(options)) {
    items.forEach((item, i) => {
      const button = document.createElement('button');
      if (key === 'photos') {
        button.className = 'thumb';
        const img = new Image();
        img.loading = 'lazy';
        img.draggable = false;
        img.src = asset(item);
        img.alt = item.title;
        button.append(img);
        allowDrop(button, item, i);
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
  $('#inspect').onclick = result.onclick = () => showPhoto(...current(), false, result);
  sample.onclick = () => showPhoto(...current(), true, sample);
  async function printPhoto(from) {
    if (controls.disabled) return;
    cancelDrag?.();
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
    sample.getAnimations().forEach(a => a.cancel());
    tap($('.start'));
    status.textContent = '正在取出样片…';
    try {
      image.alt = [photo.title, finish.label, scene.label].join(' · ');
      image.src = path;
      let insert;
      if (from) {
        const to = sample.getBoundingClientRect();
        const dx = from.x - to.x + (from.width - to.width)/2;
        const dy = from.y - to.y + (from.height - to.height)/2;
        $('.inlet').classList.add('inserting');
        insert = animate(sample, [
          {transform:'translate(' + dx + 'px,' + dy + 'px) rotate(7deg) scale(' + from.width/to.width + ')'},
          {transform:'none'}
        ], 380).then(() => $('.inlet').classList.remove('inserting'));
      }
      await Promise.all([image.decode(), insert]);
      status.textContent = '冲印中…';
      press.classList.add('busy');
      await animate(sample, [
        {translate:'0 0'}, {translate:'0 9%', offset:.18}, {translate:'0 9%', offset:.28}, {translate:'0 102%'}
      ], 1100, 0, 'linear');
      sample.hidden = true;
      result.hidden = false;
      await animate(result, [{transform:'translateY(-102%)'},{transform:'translateY(0)'}], 1650, 220, 'steps(30,end)');
      press.classList.remove('busy');
      press.classList.add('developed');
      await animate($('.outlet'), [
        { transform:'none', boxShadow:'none' },
        { transform:getComputedStyle($('.outlet')).transform }
      ], 640, 90, 'cubic-bezier(.23,.9,.28,1.09)');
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
  $('#print').onclick = $('.start').onclick = () => printPhoto();
  refresh();
  setMotion(motion, true);

  // Keep one variable fixed in each comparison, using lightweight copies until a print opens.
  const switches = all('.switch button');
  function layPrints(sheet) {
    [...sheet.children].forEach((card, i) => animate(card, [
      { opacity:0, translate:'3% -12%', rotate:'6deg', scale:1.06 },
      { opacity:1, translate:'0 1%', rotate:'-.5deg', scale:1, offset:.78 },
      { translate:'0 0', rotate:'0deg', scale:1 }
    ], 525, i*72));
  }
  function contactSheet(shop, changed = false) {
    const sheet = $('#prints');
    const previousHeight = sheet.offsetHeight;
    sheet.getAnimations().forEach(animation => animation.cancel());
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
      card.onclick = () => showPhoto(photo, shop ? finishes[3] : item, shop ? item : scenes[0], false, card);
      sheet.append(card);
    });
    if (changed) {
      animate(sheet, [{height:previousHeight+'px'}, {height:sheet.offsetHeight+'px'}], 440);
      layPrints(sheet);
    }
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
      if (entry.intersectionRatio < .08) continue;
      enter.unobserve(entry.target);
      if (entry.target.id === 'prints') layPrints(entry.target);
      else animate(entry.target, [{ opacity:0, translate:'0 36px' }, { opacity:1, translate:'0 0' }], 690);
    }
  }, { threshold:.08 });
  all('.monitor, .form-sheet, .press, #prints, .questions, .closing').forEach(item => enter.observe(item));
})();
