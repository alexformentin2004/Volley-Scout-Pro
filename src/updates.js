let waiting11=null,updateRequested11=false,reloadPending11=false,offline13=false;
function safeUpdate11(){return ['Home','Archivio','Squadre','Impostazioni','Partita','Cestino'].includes(page11)&&!sheet&&!storageError&&!save11&&!msError&&!importBusy11&&!document.querySelector('dialog[open]')}
function offerUpdate11(){
 const label=$('offline13');if(label)label.textContent=offline13?'App disponibile offline su questo dispositivo.':'Completa un primo avvio online per preparare l’app offline.';
 if(!(waiting11||reloadPending11)||!safeUpdate11()||$('update11'))return;
 const el=document.querySelector('.content11');if(!el)return;
 const box=document.createElement('div');box.className='update13';const b=document.createElement('button');b.id='update11';b.textContent='Aggiornamento disponibile';
 const message=document.createElement('span');message.setAttribute('role','status');
 b.onclick=()=>{try{if(!safeUpdate11())return;vspStorage.check();if(reloadPending11){location.reload();return}
 updateRequested11=true;message.textContent='Verifica delle sessioni aperte…';waiting11?.postMessage('ACTIVATE')}catch(e){message.textContent=e.message}};
 box.append(b,message);el.prepend(box);
}
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){
 let hadController11=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  if(reg.waiting)waiting11=reg.waiting;
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller){waiting11=w;offerUpdate11()}})});
  navigator.serviceWorker.ready.then(()=>{offline13=true;offerUpdate11()});offerUpdate11()
 }).catch(()=>offerUpdate11());
 navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data==='VSP_CAN_UPDATE'){let safe=false;try{vspStorage.check();safe=safeUpdate11()}catch{}e.ports[0]?.postMessage(safe)}
  if(e.data==='VSP_UPDATE_BUSY'){updateRequested11=false;const el=$('update11')?.nextElementSibling;if(el)el.textContent='Termina lo Scout Live o chiudi le altre schede, poi riprova.'}
 });
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadController11&&!updateRequested11){hadController11=true;return}hadController11=true;waiting11=null;if(updateRequested11&&safeUpdate11()){location.reload();return}reloadPending11=true;offerUpdate11()})
}
const r11=render;render=function(){r11();offerUpdate11()};
