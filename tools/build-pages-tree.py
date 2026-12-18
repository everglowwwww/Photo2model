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

    paths = {
        'index.html', 'showcase/index.html',
        '展示素材/视频/用照片玩模型-16秒.mp4', '展示素材/视频/完整演示-中文字幕.mp4',
        '展示素材/作品集接入/photo2model/model/1.webp',
        # Keep previously published direct links available.
        '展示素材/视频/快速预览-12秒.mp4', '展示素材/图片/工作台-原照与成片.jpg',
    }
    gallery = 'output/静态图集/模型涂装-v2/'
    paths.update({gallery + '看图.html', gallery + '图集总览.jpg'})
    for folder, extension in [('WebP', '.webp'), ('PNG', '.png')]:
        images = {p for p in tracked if p.startswith(gallery + folder + '/') and p.endswith(extension)}
        if len(images) != 7:
            raise SystemExit(f'Expected seven {folder} gallery images, got {len(images)}')
        paths.update(images)
    for name in ('source', 'finish', 'scene', 'preview', 'compare', 'archive'):
        paths.add(f'展示素材/作品集接入/photo2model/{name}.webp')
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
