
/* Volley Scout Pro — Phase 3 experimental sequence engine, independent of match engine. */
(function(root){'use strict';
const G=['#','+','!','/','−','='];
const definitions={
 B:['Ace','Efficace','Intermedia','Overpass','Facile','Errore'],
 R:['Perfetta','Positiva','Intermedia','Overpass','Negativa','Errore'],
 A:['Perfetta','Positiva','Intermedia','Overpass','Negativa','Errore'],
 T:['Punto','Positivo','Intermedio','Negativo','Murato punto','Errore'],
 M:['Punto','Positivo','Intermedio','Rinvio','Negativo','Errore'],
 D:['Perfetta','Positiva','Intermedia','Overpass','Negativa','Errore'],
 C:['Perfetta','Errore'],F:['Perfetta','Positiva','Intermedia','Overpass','Negativa','Errore'],I:['Perfetta','Errore']};
const names={B:'Battuta',R:'Ricezione',A:'Alzata',T:'Attacco',M:'Muro',D:'Difesa',C:'Copertura',F:'Free ball ricevuta',I:'Free ball inviata'};
const parent={C:'D',F:'D',I:'T'};
const rules={B:{'+':'DMF','!':'MD','/':'TAF','−':'MD'},R:{'#':'A','+':'A','!':'A','/':'MD','−':'AI'},A:{'#':'T','+':'T','!':'T','/':'MD','−':'TI'},T:{'+':'MDF','!':'MD','/':'MDC'},M:{'+':'D','!':'DM','/':'MD','−':'D'},D:{'#':'A','+':'A','!':'A','/':'MD','−':'AI'},C:{'#':'AT'},F:{'#':'A','+':'A','!':'A','/':'MD','−':'AI'},I:{'#':'MD'}};
const codes=f=>{if(!Object.hasOwn(definitions,f))throw Error('Fondamentale sconosciuto');return f==='C'||f==='I'?['#','=']:G.slice()};
const winner=(f,q)=>{if(!codes(f).includes(q))throw Error('Valutazione non valida');return q==='='||f==='T'&&q==='−'?'them':q==='#'&&['B','T','M'].includes(f)?'us':null};
const start=server=>{if(!['us','them'].includes(server))throw Error('Servizio non valido');return {server,rally:1,score:[0,0],options:[server==='us'?'B':'R'],selected:server==='us'?'B':'R',athlete:null,events:[]}};
const propose=(s,opts,preferred=null)=>({...s,options:[...new Set(opts)],selected:preferred??(opts.length===1?opts[0]:null),athlete:null});
const select=(s,f)=>{codes(f);return {...s,selected:f,athlete:null}};
const choose=(s,p)=>{if(!s.selected)throw Error('Scegli il fondamentale');if(p===null||p===undefined||String(p).trim()==='')throw Error('Atleta mancante');return {...s,athlete:String(p)}};
const point=(s,w,source='manual',responsible=null)=>{if(!['us','them'].includes(w))throw Error('Punto non valido');if(responsible!==null&&(w!=='them'||source!=='manual'))throw Error('Responsabilità non applicabile');return propose({...s,score:s.score.map((v,i)=>v+(i===(w==='us'?0:1)?1:0)),server:w,rally:s.rally+1,events:[...s.events,{type:'point',rally:s.rally,winner:w,source,responsible}]},[w==='us'?'B':'R'])};
const record=(s,q)=>{if(!s.selected||s.athlete===null)throw Error('Seleziona fondamentale e atleta');const f=s.selected,w=winner(f,q);const a={...s,events:[...s.events,{type:'action',rally:s.rally,fund:parent[f]||f,variant:parent[f]?f:null,athlete:s.athlete,quality:q}]};return w?point(a,w,'automatic'):propose(a,rules[f][q].split(''),f==='B'&&q==='+'?'D':null)};
const skip=s=>{if(!s.selected)throw Error('Scegli prima quale azione saltare');const f=s.selected;const opts=f==='A'?['T','I']:f==='D'?['A','T','I']:f==='T'?['M','D','C']:[...new Set(Object.values(rules[f]).flatMap(v=>v.split('')))];return propose({...s,events:[...s.events,{type:'skip',rally:s.rally,expected:f}]},opts)};
const suggestAthlete=(s,setter,visible)=>{if(s.selected!=='A'||setter==null||!visible.map(String).includes(String(setter)))return null;const last=s.events.at(-1);if(last?.rally===s.rally&&(last.type==='skip'||last.type==='action'&&['R','D'].includes(last.fund)&&last.athlete===String(setter)))return null;return String(setter)};
const api={names,definitions,codes,winner,start,select,choose,record,point,skip,suggestAthlete};if(typeof module!=='undefined')module.exports=api;else root.VSPSequence=api;
})(globalThis);

