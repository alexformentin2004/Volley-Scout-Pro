/* 12F: a single atomic localStorage snapshot. Old keys remain read-only for migration. */
const vspStorage=(()=>{
 const key='vsp.snapshot.v1', keys=['vsp.match.phase6.archive.v1','vsp.match.phase6.v1','vsp.modern11.v1','vsp.stats.weights.v1'];
 let raw, data, fault='';
 try{raw=localStorage.getItem(key);if(raw!==null){const x=JSON.parse(raw);if(x.version!==1||!x.values||typeof x.values!=='object'||Array.isArray(x.values)||Object.entries(x.values).some(([k,v])=>!keys.includes(k)||typeof v!=='string'))throw Error('Snapshot non valido');data=x.values;}else{data={};for(const k of keys){const v=localStorage.getItem(k);if(v!==null)data[k]=v}}}catch(e){fault=e.message;data={}}
 function check(){if(fault)throw Error(fault);if(localStorage.getItem(key)!==raw)throw Error('Dati modificati in un’altra scheda: ricaricare prima di salvare');}
 function write(values){check();const next={...data,...values};const serialized=JSON.stringify({version:1,values:next});localStorage.setItem(key,serialized);raw=serialized;data=next;}
 return {key,getItem(k){if(fault)throw Error(fault);return data[k]??null},setItem(k,v){if(!keys.includes(k))throw Error('Chiave non valida');write({[k]:String(v)})},write,check};
})();
