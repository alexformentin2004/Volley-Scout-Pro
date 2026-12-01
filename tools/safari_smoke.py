"""Exercise the actual SafariDriver provided by a Mac or an iPhone simulator."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import json
from pathlib import Path
import subprocess
import sys
import time
from threading import Thread
from urllib.request import Request,urlopen
from urllib.error import URLError

ROOT=Path(__file__).resolve().parents[1]
def rpc(method,path,payload=None):
    data=None if payload is None else json.dumps(payload).encode('utf-8')
    req=Request('http://127.0.0.1:4444'+path,data=data,method=method,headers={'Content-Type':'application/json'})
    with urlopen(req,timeout=100) as response:
        return json.load(response).get('value')
def check(name,value):
    if not value:
        raise AssertionError(name)
    print('PASS',name,flush=True)
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--ios',action='store_true')
    args=parser.parse_args()
    with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=ROOT)) as site:
        Thread(target=site.serve_forever,daemon=True).start()
        driver=subprocess.Popen(['/usr/bin/safaridriver','-p','4444'])
        sid=None
        try:
            for _ in range(50):
                try:
                    rpc('GET','/status')
                    break
                except URLError:
                    time.sleep(.2)
            cap={'browserName':'Safari','platformName':'iOS' if args.ios else 'macOS'}
            if args.ios:
                cap['safari:useSimulator']=True
            session=rpc('POST','/session',{'capabilities':{'alwaysMatch':cap}})
            sid='/session/'+session['sessionId']
            print('Safari capabilities',json.dumps(session['capabilities']),flush=True)
            run=lambda script:rpc('POST',sid+'/execute/sync',{'script':script,'args':[]})
            rpc('POST',sid+'/url',{'url':f'http://127.0.0.1:{site.server_port}/'})
            check('Home',run("return document.querySelector('h1')?.textContent==='Home'"))
            check('Manifest e service worker disponibili',run("return !!document.querySelector('[rel=manifest]')&&'serviceWorker' in navigator"))
            run("changeMS(n=>n.teams.push({id:'safari',name:'Test Safari',roster:clone(M.demo.roster)}));render();")
            run("document.querySelector('[data-act=\"ms:setup\"]').click();document.querySelector('#away11').value='Ospiti';document.querySelector('[data-act=\"ms:start\"]').click()")
            check('Avvio Live',run("return page11==='Live' && document.querySelectorAll('.player').length===6"))
            run("document.querySelector('[data-act=\"p:1\"]').click();document.querySelector('[data-act=\"g:+\"]').click();")
            check('Due tocchi e persistenza',run("return doc.events.length===1 && JSON.parse(vspStorage.getItem(ARCH)).games[0].doc.events.length===1"))
            run("document.querySelector('[data-act=\"stats9\"]').click()")
            check('Dashboard',run("return document.querySelectorAll('.auditKpi').length===4"))
            rpc('POST',sid+'/refresh',{})
            check('Riapertura',run("return doc.events.length===1"))
        finally:
            if sid:
                rpc('DELETE',sid)
            driver.terminate()
            driver.wait(timeout=10)
            site.shutdown()
if __name__=='__main__':
    main()
