"""Build the current campaign package from the portfolio manifest and reviewed supporting files."""
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[2]
assets = root / '展示素材'
target = root / 'output' / 'Photo2Model-展示素材.zip'
target.parent.mkdir(exist_ok=True, parents=True)
manifest = assets / '作品集接入/photo2model.json'
work = json.loads(manifest.read_text(encoding='utf-8'))
files = {
    manifest, assets / '素材说明.md', assets / '动图/冲印预览.gif',
    manifest.parent / 'photo2model.css', manifest.parent / 'photo2model/viewer.png',
    assets / '视频/完整演示-中文字幕.mp4',
}
for chapter in work['chapters']:
    files.add(manifest.parent / (chapter['file'] + '.webp'))
for film in work['films']:
    for key in ('file', 'captions'):
        if key in film:
            files.add(assets / '视频' / Path(film[key]).name)
for pattern in ('0[1-7]-*.jpg', '手机-*.jpg', '工作台-原照与成片.jpg', '模型涂装-图集总览.jpg',
                '餐车-四种状态.jpg', '小店-*.jpg'):
    files.update((assets / '图片').glob(pattern))
tmp = target.with_suffix('.zip.tmp')
with ZipFile(tmp, 'w', compression=ZIP_DEFLATED, compresslevel=2) as bundle:
    for item in sorted(files):
        bundle.write(item, Path('Photo2Model-展示素材') / item.relative_to(assets))
tmp.replace(target)
print(f'{len(files)} files in {target.name}')
