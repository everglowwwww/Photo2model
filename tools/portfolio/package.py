"""Bundle the curated exports without browser data, intermediate frames or source code."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[2]
assets = root / '展示素材'
target = root / 'output' / 'Photo2Model-展示素材.zip'
target.parent.mkdir(exist_ok=True)
extensions = {'.jpg', '.png', '.gif', '.webp', '.css', '.json', '.mp4', '.vtt', '.md'}
with ZipFile(target, 'w', compression=ZIP_DEFLATED, compresslevel=2) as bundle:
    for item in sorted(assets.rglob('*')):
        if item.is_file() and item.suffix in extensions and not item.name.startswith('.'):
            bundle.write(item, Path('Photo2Model-展示素材') / item.relative_to(assets))
    print(f'{len(bundle.namelist())} files in {target.name}')
