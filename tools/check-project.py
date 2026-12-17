#!/usr/bin/env python3
"""Check runtime paths, documentation links, source snapshots and JS syntax."""
from html.parser import HTMLParser
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import unquote

parser = argparse.ArgumentParser()
parser.add_argument('--organization', action='store_true', help='Also compare the reorganized runtime with the pre-move baseline')
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
failures, refs = [], []

def local_ref(value, base):
    if not value or re.match(r'^(?:#|[a-zA-Z][\w+.-]*:|//)', value):
        return
    path = unquote(re.split(r'[?#]', value, maxsplit=1)[0])
    if path:
        refs.append((base / path).resolve())

class Entry(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.base = path.parent
        self.ids = set()
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key == 'id': self.ids.add(value)
            if key in ('src', 'href', 'poster'): local_ref(value, self.base)

for entry, script in [('index.html', 'app.js'), ('showcase/index.html', 'showcase.js')]:
    page = Entry(root / entry)
    used = set(re.findall(r"\$\(['\"]#([\w-]+)['\"]", (root/'src/scripts'/script).read_text()))
    failures.extend(f'Unknown DOM id in {entry}: {item}' for item in sorted(used - page.ids))
for file in (root/'src/styles').glob('*.css'):
    for value in re.findall(r'url\([\'\"]?([^\)\'\"]+)', file.read_text()): local_ref(value, file.parent)
catalog = root/'src/scripts/catalog.js'
for value in re.findall(r'[\'\"](assets/[^\'\"]+)[\'\"]', catalog.read_text()): local_ref(value, root)
for file in [root/'README.md', root/'AGENTS.md', root/'PROJECT_STATUS.md', *(root/'docs').rglob('*.md'), *(root/'skills').rglob('*.md')]:
    for value in re.findall(r'\]\(([^\)]+)\)', file.read_text()): local_ref(value.strip('<>'), file.parent)
missing = sorted({str(file.relative_to(root)) if file.is_relative_to(root) else str(file) for file in refs if not file.exists()})
failures.extend('Missing reference: '+file for file in missing)
scripts = sorted((root/'src/scripts').glob('*.js'))
for file in scripts:
    result = subprocess.run(['node', '--check', str(file)], capture_output=True, text=True)
    if result.returncode: failures.append(result.stderr.strip())
result = subprocess.run([sys.executable, str(root/'tools/sync-skill-modules.py'), '--check'], capture_output=True, text=True)
if result.returncode: failures.append(result.stdout+result.stderr)
library_catalog = root/'src/scripts/library-catalog.js'
if library_catalog.exists():
    library = json.loads(library_catalog.read_text().split('window.P2M_LIBRARY = ', 1)[1].rstrip(';\n'))
    for case in library['cases']:
        local_ref(case['source'], root)
        for image in case['outputs'].values(): local_ref(image, root)
    missing_library = sorted({str(file.relative_to(root)) for file in refs if not file.exists()})
    failures.extend('Missing library reference: '+file for file in missing_library)
    result = subprocess.run([sys.executable, str(root/'tools/build-library.py'), '--check'], capture_output=True, text=True)
    if result.returncode: failures.append(result.stdout+result.stderr)
manifest = json.loads((root/'archive/manifests/reorganization-2026-12-15.json').read_text())
protected = [item for item in manifest['files'] if item['before'].startswith(('assets/', 'docs/archive/')) or (args.organization and item['before'].startswith('scripts/') and item['before'].endswith('.js'))]
for item in protected:
    file = root/item['after']
    if not file.exists() or hashlib.sha256(file.read_bytes()).hexdigest() != item['sha256Before']:
        failures.append('Preserved asset/source changed: '+item['after'])
print(json.dumps({'references':len(refs), 'runtimeScripts':len(scripts), 'preservedBaselineFiles':len(protected), 'failures':failures}, ensure_ascii=False, indent=2))
raise SystemExit(bool(failures))
