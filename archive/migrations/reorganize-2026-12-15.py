from pathlib import Path
import hashlib,json,shutil,os,re

root=Path(__file__).resolve().parents[1]
assert (root/'scripts/app.js').exists(), 'Project is already organized or not at the expected baseline.'
files={str(f.relative_to(root)):hashlib.sha256(f.read_bytes()).hexdigest() for f in root.rglob('*') if f.is_file() and f.name!='_reorganize_once.py'}
moves={}
def move(old,new):
    assert old in files,old
    moves[old]=new
for name in ['app.js','catalog.js','store.js','skill-core.js','skill-modules.js']:move('scripts/'+name,'src/scripts/'+name)
for name in ['app.css','workflow.css']:move('styles/'+name,'src/styles/'+name)
move('scripts/sync-skill-modules.py','tools/sync-skill-modules.py')
move('design-qa.md','docs/qa/README.md')
move('docs/WORKFLOW.md','docs/product/WORKFLOW.md')
for name in ['ASSET_SOP.md','credits.md','approved-concept.png']:move('docs/'+name,'docs/design/'+name)
for old in files:
    if old.startswith('docs/prompts/'):move(old,old.replace('docs/prompts/','docs/design/prompts/',1))
    if old.startswith('docs/archive/'):
        rest=old.removeprefix('docs/archive/')
        move(old,'archive/snapshots/'+(rest if '/' in rest else 'v1/'+rest))
    if old.startswith('docs/REVISION_'):move(old,old.replace('docs/','archive/revisions/',1))
current_images={'desktop-workflow-final.jpg','job-workflow-final.jpg','review-workflow-final.jpg','mobile-workflow-final.jpg','mobile-job-final.jpg','mobile-imported-output.jpg'}
current_reports={'workflow-results.json','workflow-detector.json'}
for old in files:
    if not old.startswith('docs/qa/'):continue
    rest=old.removeprefix('docs/qa/')
    if rest.startswith('workflow-exports/'):move(old,'docs/qa/exports/'+Path(rest).name)
    elif rest in current_images:move(old,'docs/qa/screenshots/'+rest)
    elif rest in current_reports:move(old,'docs/qa/reports/'+rest)
    elif old.endswith('.jpg'):move(old,'archive/qa/screenshots/'+rest)
    elif old.endswith('.json'):move(old,'archive/qa/reports/'+rest)
    elif old.endswith('.html'):move(old,'archive/qa/comparisons/'+rest)
for name in ['source-envelope-v2.png','collection-envelope-v2.png','printer-v2.png','printer-v2.coordinates.json','collection-wallet.png']:move('assets/objects/'+name,'archive/assets/objects/'+name)
for name in ['ruins-bare-diorama-v1.png','ruins-weathered.png']:move('assets/photos/'+name,'archive/assets/photos/'+name)

# Keep a byte-exact baseline for every active text file whose paths will change.
modifiable={'index.html','README.md','PROJECT_STATUS.md','design-qa.md','styles/app.css','styles/workflow.css','scripts/sync-skill-modules.py','tests/skill-core.test.cjs','docs/WORKFLOW.md','docs/ASSET_SOP.md','docs/credits.md'}
modifiable.update(f for f in files if f.startswith('docs/REVISION_') or f in ('docs/qa/workflow-results.json','docs/qa/workflow-detector.json'))
modifiable.update(f for f in files if f.startswith('docs/qa/') and f.endswith('.html'))
for old in modifiable:
    dest=root/'archive/snapshots/pre-organization'/old;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/old,dest)
for old,new in sorted(moves.items()):
    dest=root/new;dest.parent.mkdir(parents=True,exist_ok=True);shutil.move(root/old,dest)

def target_for(token,old):
    token=token.strip()
    if not token or token.startswith(('#','http:','https:','data:','blob:','mailto:','javascript:')):return None
    raw=re.split(r'[?#]',token,1)[0]
    try:
        candidate=(Path(old).parent/raw).as_posix()
        candidate=os.path.normpath(candidate)
        if candidate not in files:
            candidate=os.path.normpath(raw)
        if candidate in files:return moves.get(candidate,candidate)
    except (ValueError,OSError):pass
    return None

def rewrite_web(text,old,new):
    def url(token):
        target=target_for(token,old)
        if target is None:return token
        suffix=token[len(re.split(r'[?#]',token,1)[0]):]
        return os.path.relpath(root/target,(root/new).parent).replace(os.sep,'/')+suffix
    text=re.sub(r'((?:src|href)=[\"\'])([^\"\']+)([\"\'])',lambda m:m[1]+url(m[2])+m[3],text)
    text=re.sub(r'(url\([\"\']?)([^\)\"\']+)([\"\']?\))',lambda m:m[1]+url(m[2])+m[3],text)
    return text

def rewrite_md(text,old,new):
    def link(m):
        target=target_for(m[2],old)
        return m[1]+os.path.relpath(root/target,(root/new).parent).replace(os.sep,'/')+m[3] if target else m[0]
    text=re.sub(r'(\]\()([^\)]+)(\))',link,text)
    # Inline code paths use project-root-relative spelling in the new docs.
    text=re.sub(r'`([^`\n]+)`',lambda m:'`'+(target_for(m[1],old) or m[1])+'`',text)
    for before,after in sorted(moves.items(),key=lambda item:len(item[0]),reverse=True):
        text=text.replace(str(root/before),after)
    text=text.replace(str(root),'.')
    return text
for old in modifiable:
    new=moves.get(old,old);path=root/new;text=path.read_text()
    if old.endswith(('.html','.css')):text=rewrite_web(text,old,new)
    elif old.endswith('.md'):text=rewrite_md(text,old,new)
    elif old.endswith('.json'):
        for before,after in sorted(moves.items(),key=lambda item:len(item[0]),reverse=True):text=text.replace(str(root/before),after)
        text=text.replace(str(root/'index.html'),'index.html')
    path.write_text(text)
# Re-point current machine-readable evidence after its move.
report=root/'docs/qa/reports/workflow-results.json';data=json.loads(report.read_text())
for item in data['exports']:item['file']='../exports/'+Path(item['file']).name
for i,name in enumerate(data['screenshots']):data['screenshots'][i]='../screenshots/'+Path(name).name
report.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
# Portable source snapshot: source Skill files themselves are copied byte-for-byte.
skill=Path.home()/'.codex/skills/photo2model'
for src in [skill/'SKILL.md',*sorted((skill/'references').rglob('*.md'))]:
    dest=root/'skills/photo2model'/src.relative_to(skill);dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src,dest)
# Development-only consumers now use src/ and the in-repository Skill.
sync=root/'tools/sync-skill-modules.py';text=sync.read_text().replace("default=Path.home()/'.codex/skills/photo2model'","default=Path(__file__).resolve().parents[1]/'skills/photo2model'").replace("Path(__file__).resolve().parent/'skill-modules.js'","Path(__file__).resolve().parents[1]/'src/scripts/skill-modules.js'");sync.write_text(text)
test=root/'tests/skill-core.test.cjs';text=test.read_text().replace("path.join(root,'scripts',file)","path.join(root,'src','scripts',file)");test.write_text(text)
# Empty old directories are removed; no source/media file is deleted.
for folder in sorted([x for x in root.rglob('*') if x.is_dir()],key=lambda x:len(x.parts),reverse=True):
    if not any(folder.iterdir()):folder.rmdir()
manifest={'date':'2026-12-15','baselineFiles':len(files),'baselineBytes':sum((root/moves.get(f,f)).stat().st_size for f in files),'files':[{'before':old,'after':moves.get(old,old),'sha256Before':sha,'preserved':hashlib.sha256((root/moves.get(old,old)).read_bytes()).hexdigest()==sha,'baselineCopy':str(Path('archive/snapshots/pre-organization')/old) if old in modifiable else None} for old,sha in files.items()]}
out=root/'archive/manifests/reorganization-2026-12-15.json';out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
script=root/'archive/migrations/reorganize-2026-12-15.py';script.parent.mkdir(parents=True,exist_ok=True);shutil.move(__file__,script)
print(json.dumps({'originalFiles':len(files),'movedFiles':len(moves),'assetBytesPreserved':all(item['preserved'] for item in manifest['files'] if item['before'].startswith('assets/')),'historySnapshotsPreserved':all(item['preserved'] for item in manifest['files'] if item['before'].startswith('docs/archive/')),'runtimeJSByteIdentical':all(item['preserved'] for item in manifest['files'] if item['before'].startswith('scripts/') and item['before'].endswith('.js')),'manifest':str(out.relative_to(root))},ensure_ascii=False))
