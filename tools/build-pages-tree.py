#!/usr/bin/env python3
"""Assemble the static site from a committed tree without touching the checkout or pushing."""
import json
import os
from pathlib import Path
from subprocess import check_output
import sys
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parents[1]


def git(*args, data=None, env=None):
    return check_output(['git', *args], cwd=root, input=data, env=env)


def main(ref):
    commit = git('rev-parse', '--verify', ref + '^{commit}').decode().strip()
    tracked = {}
    for row in git('ls-tree', '-rz', commit).split(b'\0'):
        if row:
            meta, path = row.split(b'\t', 1)
            tracked[path.decode()] = row

    # Use current paths in the site, plus the direct URLs published before the reorganization.
    paths = {'index.html', 'showcase/index.html'}
    aliases = {
        '展示素材/视频/用照片玩模型-16秒.mp4': '展示素材/02-宣传片/用照片玩模型-16秒.mp4',
        '展示素材/视频/完整演示-中文字幕.mp4': '展示素材/03-操作实录/完整演示-中文字幕.mp4',
        '展示素材/作品集接入/photo2model/model/1.webp': '展示素材/05-作品集接入/photo2model/model/1.webp',
    }
    for name in ('source', 'finish', 'scene', 'preview', 'compare', 'archive'):
        aliases[f'展示素材/作品集接入/photo2model/{name}.webp'] = f'展示素材/04-界面截图/演示步骤/{name}.webp'
    gallery = '展示素材/01-作品图集/'
    images = {gallery + '看图.html', gallery + '图集总览.jpg'}
    for folder, extension in [('WebP', '.webp'), ('PNG', '.png')]:
        group = {p for p in tracked if p.startswith(gallery + folder + '/') and p.endswith(extension)}
        if len(group) != 7:
            raise SystemExit(f'Expected seven {folder} gallery images, got {len(group)}')
        images.update(group)
    for image in images:
        aliases[image.replace(gallery, 'output/静态图集/模型涂装-v2/')] = image
    paths.update(aliases.values())
    # These two assets are only served under their original names.
    aliases['展示素材/视频/快速预览-12秒.mp4'] = 'archive/showcase/初版-双相纸/视频/快速预览-12秒.mp4'
    aliases['展示素材/图片/工作台-原照与成片.jpg'] = '展示素材/04-界面截图/桌面/工作台-原照与成片.jpg'
    for public, source in aliases.items():
        meta = tracked[source].split(b'\t', 1)[0]
        tracked[public] = meta + b'\t' + public.encode()
        paths.add(public)
    for path in tracked:
        if path.startswith(('src/scripts/', 'src/styles/')) and path.endswith(('.css', '.js')):
            paths.add(path)
        if path.startswith('assets/') and path.endswith(('.webp', '.jpg', '.jpeg', '.png', '.svg', '.ttf', '-LICENSE.txt')):
            paths.add(path)

    script = git('show', commit + ':src/scripts/library-catalog.js').decode()
    catalog = json.loads(script.split('window.P2M_LIBRARY = ', 1)[1].rstrip(';\n'))
    for case in catalog['cases']:
        paths.update((case['source'], case['metadata']))
        paths.update(case['outputs'].values())

    entries = [tracked[path] for path in sorted(paths)]
    if any(not entry.startswith(b'100644 blob ') for entry in entries):
        raise SystemExit('Expected regular static files only')
    empty = git('hash-object', '-w', '--stdin', data=b'').strip()
    entries.append(b'100644 blob ' + empty + b'\t.nojekyll')
    with TemporaryDirectory() as temp:
        env = {**os.environ, 'GIT_INDEX_FILE': str(Path(temp) / 'index')}
        git('update-index', '-z', '--index-info', data=b'\0'.join(entries) + b'\0', env=env)
        print(git('write-tree', env=env).decode().strip())


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'HEAD')
