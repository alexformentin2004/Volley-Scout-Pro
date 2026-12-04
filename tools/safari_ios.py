"""Open the unmodified app in real Mobile Safari on a booted CoreSimulator."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json
from pathlib import Path
import subprocess
from threading import Event,Thread
from urllib.parse import urlparse
import sys
ROOT=Path(__file__).resolve().parents[1]
# This harness is served solely on the runner's loopback interface.
HARNESS="""<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>Collaudo Safari</title>
<iframe id="app" src="/" style="border:0;width:100%;height:90vh"></iframe><script>
const frame=document.getElementById('app');let started=false;let passed=[];
const report=data=>fetch('/_esito',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,passed,ua:navigator.userAgent})});
function check(name,condition){if(!condition)throw Error(name);passed.push(name)}
async function wait(read){for(let i=0;i<100;i++){if(await read())return;await new Promise(r=>setTimeout(r,150))}throw Error('Timeout stato applicazione')}
frame.onload=async()=>{if(started)return;started=true;try{
 const doc=()=>frame.contentDocument,win=()=>frame.contentWindow,ev=s=>win().eval(s);
 const tap=s=>{const el=doc().querySelector('[data-act="'+s+'"]');if(!el||el.disabled)throw Error(s);el.click()};
 check('Mobile Safari su iPhone',/iPhone/.test(navigator.userAgent)&&/Safari/.test(navigator.userAgent));
 check('Home',doc().querySelector('h1')?.textContent==='Home');await wait(()=>!!win().navigator.serviceWorker.controller);
 check('Service worker effettivamente attivo',!!win().navigator.serviceWorker.controller);
 ev("changeMS(n=>n.teams.push({id:'sim',name:'Test iOS',roster:clone(M.demo.roster)}));render()");
 tap('ms:setup');doc().querySelector('#away11').value='Ospiti';tap('ms:start');
 check('Formazione sullo Scout Live',doc().querySelectorAll('.player').length===6);
 tap('p:1');tap('g:+');check('Due tocchi e salvataggio',ev("doc.events.length===1 && JSON.parse(vspStorage.getItem(ARCH)).games[0].doc.events.length===1"));
 tap('sub');check('Formazione nel cambio',doc().querySelectorAll('.lineup13 span').length===6);tap('close');tap('libero');tap('close');
 tap('stats9');check('Statistiche della rilevazione',doc().querySelector('.auditKpi strong')?.textContent==='1');tap('close');
 const saved=ev('localStorage.getItem(vspStorage.key)');const reloaded=new Promise(r=>frame.addEventListener('load',r,{once:true}));win().location.reload();await reloaded;
 check('Riapertura con snapshot identico',saved===ev('localStorage.getItem(vspStorage.key)')&&ev('doc.events.length===1'));
 await report({ok:true})
 }catch(e){await report({ok:false,error:String(e)})}};
</script>"""
class Harness(SimpleHTTPRequestHandler):
    def do_GET(self):
        if urlparse(self.path).path=='/_prova':
            data=HARNESS.encode();self.send_response(200);self.send_header('Content-type','text/html; charset=utf-8');self.send_header('Content-length',str(len(data)));self.end_headers();self.wfile.write(data)
        else:super().do_GET()
    def do_POST(self):
        if self.path!='/_esito':self.send_error(404);return
        length=int(self.headers.get('Content-Length',0))
        if length<1 or length>16384:self.send_error(400);return
        self.server.result=json.loads(self.rfile.read(length));self.send_response(204);self.end_headers();self.server.finished.set()
if __name__=='__main__':
    device=sys.argv[1]
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Harness,directory=ROOT)) as srv:
        srv.finished=Event();srv.result=None;Thread(target=srv.serve_forever,daemon=True).start()
        print('Simulator',subprocess.check_output(['xcrun','simctl','getenv',device,'SIMULATOR_MODEL_IDENTIFIER'],text=True).strip(),flush=True)
        subprocess.run(['xcrun','simctl','openurl',device,f'http://127.0.0.1:{srv.server_port}/_prova'],check=True)
        if not srv.finished.wait(120):raise SystemExit('Mobile Safari non ha completato la prova sul simulatore.')
        print(json.dumps(srv.result,ensure_ascii=False),flush=True);srv.shutdown()
        raise SystemExit(0 if srv.result['ok'] else 1)
