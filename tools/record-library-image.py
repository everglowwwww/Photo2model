#!/usr/bin/env python3
"""Record a built-in tool artifact without pixel edits or overwriting prior versions."""
import argparse,json,shutil,hashlib
from pathlib import Path
from datetime import datetime,timezone
p=argparse.ArgumentParser();p.add_argument('job_id');p.add_argument('image');p.add_argument('--legacy-prompt');p.add_argument('--version',type=int,default=1);p.add_argument('--references',nargs='*');a=p.parse_args()
root=Path(__file__).resolve().parents[1]
case,key=a.job_id.split('--',1);meta=root/'library'/case/'generation'/(key+'.json');d=json.loads(meta.read_text());
if a.version>1:
 d.setdefault('priorVersions',[]).append({'output':d['output'],'status':d['status'],'sha256':d.get('sha256')});d['output']=f'library/{case}/outputs/{key}-v{a.version}.png';d['repairAttempts']=a.version-1
dst=root/d['output']
if dst.exists():
 if hashlib.sha256(dst.read_bytes()).hexdigest()!=hashlib.sha256(Path(a.image).read_bytes()).hexdigest():raise SystemExit('Refusing to overwrite previous generated image')
else:shutil.copy2(a.image,dst)
d.update(status='generated_pending_visual_review',toolArtifact=str(Path(a.image)),sha256=hashlib.sha256(dst.read_bytes()).hexdigest(),generatedAt=datetime.now(timezone.utc).isoformat())
if a.references:d['references']=a.references
actual=root/'library'/case/'generation'/(key+'.actual.txt')
if actual.exists():d['exactPrompt']=str(actual.relative_to(root))
if a.legacy_prompt:d.update(tool='historical built-in image_gen, re-used after review',exactHistoricalPrompt=a.legacy_prompt)
meta.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n');print(json.dumps({'id':a.job_id,'output':d['output'],'bytes':dst.stat().st_size}))
