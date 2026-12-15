#!/usr/bin/env python3
"""Snapshot Photo2Model's reusable prompt blocks for the offline workbench."""
import argparse
import hashlib
import json
from pathlib import Path
import re

parser = argparse.ArgumentParser()
parser.add_argument('--skill-dir', type=Path, default=Path.home()/'.codex/skills/photo2model')
args = parser.parse_args()
root = args.skill_dir.resolve()
refs = root/'references'
source_files = {}

def block(file, section):
    text = (refs/file).read_text()
    source_files[str(file)] = hashlib.sha256((refs/file).read_bytes()).hexdigest()
    body = text.split(section, 1)[1]
    return re.search(r'```text\n(.*?)```', body, re.S).group(1).strip()

states = {'bare':'bare-kit.md', 'primed':'primed-wip.md', 'painted':'clean-painted.md', 'weathered':'weathered-finished.md'}
presentations = {'diorama':'studio-diorama.md', 'studio':'studio-display.md', 'workbench':'workbench.md', 'box':'generated-box.md'}
data = {'base':block(Path('prompt-template.md'), '## Base prompt'), 'states':{}, 'presentations':{}, 'repairs':{'states':{}, 'presentations':{}}, 'sourceHash':hashlib.sha256((root/'SKILL.md').read_bytes()).hexdigest()}
for key, name in states.items():
    file = Path('build-states')/name
    data['states'][key] = block(file, '### Prompt block')
    data['repairs']['states'][key] = block(file, '### Repair block')
for key, name in presentations.items():
    file = Path('presentations')/name
    data['presentations'][key] = block(file, '### Prompt block')
    data['repairs']['presentations'][key] = block(file, '### Repair block')
data['repairs']['perspective'] = block(Path('quality-check.md'), '### Shared perspective repair')
data['repairs']['subjects'] = block(Path('quality-check.md'), '### Subject selection repair')
data['sourceFiles'] = source_files
out = Path(__file__).resolve().parent/'skill-modules.js'
out.write_text("'use strict';\nwindow.P2M_MODULES = "+json.dumps(data, ensure_ascii=False, indent=2)+";\n")
print(f'Updated {out.name}: {len(states)} states, {len(presentations)} presentations; source fingerprints recorded.')
