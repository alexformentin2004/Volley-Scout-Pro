"""Build the offline app with the standard library, using paths relative to this repository."""
import hashlib
import json
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'src'
def template(name):
    return re.sub(r'\{\{VSP:([\w.-]+)\}\}', lambda m:(SRC/m[1]).read_text(encoding='utf-8'),(SRC/name).read_text(encoding='utf-8'))
def build():
    for path,name in [('index.html','app.template.html'),('conversione/index.html','convertitore.template.html'),('storico/index.html','storico.template.html')]:
        dest=ROOT/path
        dest.parent.mkdir(exist_ok=True)
        dest.write_text(template(name),encoding='utf-8')
    paths=['index.html','conversione/index.html','storico/index.html','manifest.webmanifest','icon-192.png','icon-512.png','assets/hero.webp','assets/ball.webp','assets/hero-mobile.webp','assets/ball-square.webp']
    digest=hashlib.sha256()
    worker=(SRC/'worker.js').read_text(encoding='utf-8')
    digest.update(worker.encode())
    for item in paths:
        digest.update(item.encode())
        digest.update((ROOT/item).read_bytes())
    version=digest.hexdigest()[:16]
    (ROOT/'sw.js').write_text(worker.replace('__HASH__',version).replace('__FILES__',json.dumps(['./'+k for k in paths])),encoding='utf-8')
    print('Volley Scout Pro 2.0 · '+version)
if __name__=='__main__':
    build()
