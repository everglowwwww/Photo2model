"""Bundle the approved gallery and web assets. Keep the video master in the project."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

assets = Path(__file__).resolve().parents[2] / '展示素材'
target = assets / 'Photo2Model-展示素材.zip'
manifest = assets / '05-作品集接入/photo2model.json'
work = json.loads(manifest.read_text(encoding='utf-8'))
gallery = assets / '01-作品图集'
demo = assets / '03-操作实录'
screens = assets / '04-界面截图'
files = {
    manifest, assets / '素材说明.md', demo / '冲印预览.gif', demo / '完整演示-中文字幕.mp4',
    manifest.parent / 'photo2model.css', manifest.parent / 'photo2model/viewer.png',
    gallery / '图集总览.jpg', gallery / '看图.html',
}
if len(work['chapters']) != 7:
    raise ValueError('Expected seven chapters')
for i, chapter in enumerate(work['chapters'], 1):
    name = f"{i:02d}-{chapter['title']}"
    image = gallery / 'WebP' / (name + '.webp')
    copy = manifest.parent / (chapter['file'] + '.webp')
    if copy.read_bytes() != image.read_bytes():
        raise ValueError(f'Stale portfolio image: {copy}')
    files.update({image, copy, gallery / 'PNG' / (name + '.png')})
for film in work['films']:
    folder = assets / '02-宣传片' if film['duration'] == '00:16' else demo
    for key in ('file', 'captions'):
        if key in film:
            files.add(folder / Path(film[key]).name)
for folder, names in {
    '桌面': ['01-工作台出片', '02-翻照', '03-制作状态', '04-呈现场景', '05-打印预览',
           '06-原照对比', '07-成品收藏', '工作台-原照与成片'],
    '手机': ['手机-出片', '手机-对照', '手机-翻照'],
    '选项对照': ['餐车-四种状态', '小店-四种场景', '小店-局部对照'],
}.items():
    files.update(screens / folder / (name + '.jpg') for name in names)
tmp = target.with_suffix('.zip.tmp')
with ZipFile(tmp, 'w', compression=ZIP_DEFLATED, compresslevel=2) as bundle:
    for item in sorted(files):
        bundle.write(item, Path('Photo2Model-展示素材') / item.relative_to(assets))
with ZipFile(tmp) as bundle:
    bad = bundle.testzip()
    if bad:
        raise ValueError(f'Invalid ZIP member: {bad}')
tmp.replace(target)
print(f'{len(files)} files in {target.name}')
