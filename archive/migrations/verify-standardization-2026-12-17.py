#!/usr/bin/env python3
"""Verify this documentation-only checkpoint; do not reset legitimate later changes."""
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import unquote

root = Path(__file__).resolve().parents[2]
manifest = json.loads((root / 'archive/manifests/standardization-2026-12-17.json').read_text())
failures = []
protected = 0
snapshots = 0
for entry in manifest['filesBefore']:
    name = entry['path']
    path = root / name
    if not path.is_file():
        failures.append('Original file missing: ' + name)
        continue
    must_match = name in manifest['byteProtectedFiles'] or name.startswith(tuple(manifest['byteProtectedPrefixes']))
    if must_match and name not in manifest['documentationExceptions']:
        protected += 1
        if hashlib.sha256(path.read_bytes()).hexdigest() != entry['sha256']:
            failures.append('Protected bytes changed: ' + name)
    if name in manifest['snapshots']:
        snapshots += 1
        snapshot = root / manifest['snapshots'][name]
        if not snapshot.is_file() or hashlib.sha256(snapshot.read_bytes()).hexdigest() != entry['sha256']:
            failures.append('Snapshot missing or changed: ' + name)

# The regular checker covers docs/; include new code/tool navigation here too.
navigation_links = 0
for folder in ('src', 'tools', 'tests', 'assets'):
    for path in (root / folder).rglob('*.md'):
        for value in re.findall(r'\]\(([^\)]+)\)', path.read_text()):
            if re.match(r'^(?:#|[a-zA-Z][\w+.-]*:|//)', value):
                continue
            target = unquote(re.split(r'[?#]', value.strip('<>'), maxsplit=1)[0])
            if target:
                navigation_links += 1
                if not (path.parent / target).exists():
                    failures.append('Missing navigation target: ' + str(path.relative_to(root)) + ': ' + target)

print(json.dumps({'originalFilesRetained': len(manifest['filesBefore']),
                  'byteProtectedFiles': protected, 'documentSnapshots': snapshots,
                  'navigationLinks': navigation_links, 'failures': failures}, ensure_ascii=False, indent=2))
raise SystemExit(bool(failures))
