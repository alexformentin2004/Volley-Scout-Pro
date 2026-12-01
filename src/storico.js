const $=id=>document.getElementById(id);
let source=null,originalFile=null,records=[],shown=0;
function reset(){source=null;originalFile=null;records=[];$('original').disabled=true;$('matches').hidden=true;$('events').replaceChildren();$('status').textContent=''}
function show(value,file=null){
 reset();const input=value?.format==='vsp-beta11-conversion-dossier'?value.source:value;
 let root=input;if(input?.format==='vsp-beta11-raw-recovery'){const roots=input.rows?.filter(r=>r.key==='root');if(input.version!==1||roots?.length!==1)throw Error('Root assente o duplicato');root=roots[0].value}
 if(!Array.isArray(root?.records)||root.records.some(r=>!r||!Array.isArray(r.events)))throw Error('Archivio Beta non riconosciuto');
 source=input;originalFile=value===input?file:null;records=root.records;$('original').disabled=false;
 $('pick').replaceChildren(...records.map((r,i)=>new Option((r.home||'Squadra')+' – '+(r.away||'Avversario'),i)));
 $('matches').hidden=!records.length;$('status').textContent=records.length+' partite lette. È disponibile una copia integrale.';if(records.length)selectMatch()
}
function selectMatch(){const r=records[Number($('pick').value)];let info='';try{const result=VSPBeta11.reduce(r);info=' · Set '+result.sets.join(' – ')+' · '+result.actions.length+' azioni'}catch{info=' · Ricostruzione del punteggio indisponibile'}
 $('score').textContent=r.events.length+' eventi originali'+info;shown=0;$('events').replaceChildren();more()}
function more(){const events=records[Number($('pick').value)].events;for(const e of events.slice(shown,shown+50)){const row=document.createElement('details'),head=document.createElement('summary'),body=document.createElement('pre');head.textContent=(++shown)+' · '+(e.type||'Evento')+(e.fund?' · '+e.fund:'');body.textContent=JSON.stringify(e,null,2);row.append(head,body);$('events').append(row)}$('more').hidden=shown>=events.length}
async function readDatabase(){
 const db=await new Promise((ok,no)=>{const req=indexedDB.open('vsp-phase6');req.onupgradeneeded=()=>{req.transaction.abort();no(Error('Nessun archivio Beta sul dispositivo a questo indirizzo.'))};req.onerror=()=>no(req.error);req.onsuccess=()=>ok(req.result)});
 try{return await new Promise((ok,no)=>{const tx=db.transaction('state','readonly'),rows=[],cursor=tx.objectStore('state').openCursor();cursor.onsuccess=()=>{const c=cursor.result;if(c){rows.push({key:c.key,value:c.value});c.continue()}};tx.oncomplete=()=>ok({format:'vsp-beta11-raw-recovery',version:1,exportedAt:new Date().toISOString(),rows});tx.onabort=()=>no(tx.error||Error('Lettura interrotta'))})}finally{db.close()}
}
let requestNumber=0;
async function load13(read){const id=++requestNumber;reset();try{const [value,file]=await read();if(id===requestNumber)show(value,file)}catch(e){if(id===requestNumber)$('status').textContent=e.message}}
$('go').onclick=()=>load13(async()=>[await readDatabase(),null]);
$('file').onchange=()=>{const f=$('file').files[0];if(f)load13(async()=>[JSON.parse(await f.text()),f])};
$('pick').onchange=selectMatch;$('more').onclick=more;
$('original').onclick=()=>{if(!source)return;const b=originalFile||new Blob([JSON.stringify(source,null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=originalFile?.name||'Volley_Scout_Beta11_originale.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),30000)};
