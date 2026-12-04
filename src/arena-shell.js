// SVG stroke icons are decorative. Text labels carry each action's accessible name.
const paths13 = {
 home:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z', teams:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 4a4 4 0 0 1 0 7 M19 15a4 4 0 0 1 2 4v2',
 archive:'M3 4h18v5H3z M5 10v10h14V10 M10 13h4', settings:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11 M10 3v6m5 0v6M6 15v6',
 plus:'M12 5v14M5 12h14',arrow:'M4 12h15m-6-6 6 6-6 6',back:'M20 12H5m7-7-7 7 7 7',court:'M3 5h18v14H3z M12 5v14 M8 5v14 M16 5v14',
 play:'m8 5 11 7-11 7z',bars:'M4 20V10m6 10V4m6 16v-8m5 8H2',book:'M5 4h13v16H5z M8 8h7m-7 4h7m-7 4h4',
 file:'M5 3h9l5 5v13H5z M14 3v6h5 M9 13h6m-6 4h6',changes:'M3 8h15m-4-4 4 4-4 4 M21 16H6m4-4-4 4 4 4',
 shield:'M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6z',dots:'M4 12h2m5 0h2m5 0h2',check:'m4 12 5 5L20 6',trash:'M3 6h18M8 6V3h8v3 M6 6l1 15h10l1-15',box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10',
 pulse:'M2 12h5l3-7 4 14 3-7h5'
};
function icon13(name){return '<svg class="ic13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths13[name]+'"/></svg>'}
function brand13(){return '<div class="brand13"><span class="mark13" aria-hidden="true">V</span><span>Volley Scout <b>Pro</b></span></div>'}
function localDate13(){const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')}
function action13(text,act,icon,cls=''){return act11(icon13(icon)+'<span>'+esc(text)+'</span>',act,'action13 '+cls)}
function heading13(title,detail=''){return '<div class="section13"><h2>'+esc(title)+'</h2>'+(detail?'<span>'+esc(detail)+'</span>':'')+'</div>'}
function empty13(title,detail,icon){return '<div class="empty13">'+icon13(icon)+'<div><strong>'+esc(title)+'</strong><p>'+esc(detail)+'</p></div></div>'}
function gameState13(g){return M.replay(g.doc.config,g.doc.events)}
function card11(g,state=gameState13(g)){
 const c=g.doc.config,complete=['finished','incomplete'].includes(state.status);
 return '<article class="card11 game13"><div class="gameinfo13"><small>'+esc([c.competition,c.date].filter(Boolean).join(' · ')||'Partita')+'</small><span class="chip13">'+esc(status11[state.status])+'</span></div><div class="gamepair13"><div><h3>'+esc(c.home)+'</h3><h3>'+esc(c.away)+'</h3></div><div class="result13"><b>'+state.sets[0]+'</b><b>'+state.sets[1]+'</b></div></div><div class="gamefoot13"><span>Set '+state.set+' · '+state.seq.score.join(' – ')+'</span><div>'+action13(complete?'Apri':'Riprendi','open:'+g.id,'arrow','link13')+action13('Cestino','trash:'+g.id,'trash','quiet13')+'</div></div></article>'
}
function teamCard13(t){return '<article class="team13"><span class="emblem13">'+icon13('shield')+'</span><div><h3>'+esc(t.name)+'</h3><p>'+t.roster.length+' atleti</p></div>'+action13('Gestisci rosa','team:'+t.id,'arrow','link13')+'</article>'}
function home13(games){
 const states=games.map(g=>({g,t:gameState13(g)})).sort((a,b)=>b.g.updated.localeCompare(a.g.updated));
 const open=states.filter(x=>!['finished','incomplete'].includes(x.t.status)),done=states.filter(x=>x.t.status==='finished'),target=open[0];
 const hero='<section class="arenaHero"><div class="heroCopy"><span class="heroLabel">'+icon13('court')+' Scout Live</span><h2>'+(target?'Riprendi la partita':'Prepara la prossima gara')+'</h2><p>'+(target?esc(target.g.doc.config.home)+' – '+esc(target.g.doc.config.away):'Scegli la rosa e il sestetto per iniziare la rilevazione.')+'</p>'+action13(target?'Riprendi Scout Live':'Nuova partita',target?'open:'+target.g.id:'setup',target?'play':'plus','heroAction')+'</div></section>';
 const matches=open.map(x=>card11(x.g,x.t)).join('')+(done.length?card11(done[0].g,done[0].t):'');
 return hero+'<div class="homegrid13"><section>'+heading13('Le tue partite',String(games.length)+' in archivio')+(matches||empty13('Nessuna partita in archivio','Le gare da riprendere e l’ultimo risultato compariranno qui.','archive'))+(target?action13('Nuova partita','setup','plus','primary11'):'')+'</section><section>'+heading13('Le tue squadre',String(ms.teams.length)+' salvate')+(ms.teams.length?ms.teams.slice(0,3).map(teamCard13).join(''):empty13('Prepara la tua rosa','Aggiungi i numeri di maglia e i ruoli degli atleti.','teams'))+action13('Nuova squadra','teamnew','plus','link13')+'</section></div>'
}
function shell11(){
 const games=games11(); let h='';
 if(page11==='Home')h=home13(games);
 if(page11==='Squadre')h='<div class="teamBanner13"><div><h2>Rose e numeri di maglia</h2><p>'+ms.teams.length+' squadre su questo dispositivo</p></div></div><div class="sectionLead13">'+action13('Nuova squadra','teamnew','plus','primary11')+'</div><div class="gridCards13">'+(ms.teams.map(teamCard13).join('')||empty13('Nessuna squadra salvata','Crea la prima squadra per convocare i tuoi atleti.','teams'))+'</div>';
 if(page11==='Rosa'){
  const t=ms.teams.find(x=>x.id===team11);
  h=action13('Squadre','nav:Squadre','back','link13')+'<section class="block13"><h2>'+esc(t.name)+'</h2><div class="formLine13"><label>Nome squadra<input id="teamName11" value="'+esc(t.name)+'"></label>'+act11('Salva nome','teamname')+'</div></section>'+heading13('Rosa',t.roster.length+' atleti')+action13('Atleta','athlete:new','plus','primary11')+t.roster.map((p,i)=>'<article class="ath13"><span class="num13">'+esc(p.id)+'</span><div><strong>'+esc(p.name)+' '+esc(p.surname||'')+'</strong><p>'+esc(roleNames[p.role])+'</p></div><div>'+act11('Modifica','athlete:'+i)+' '+act11('Rimuovi','athdel:'+i)+'</div></article>').join('');
 }
 if(page11==='Archivio'){
  const matches=games.filter(g=>[g.doc.config.home,g.doc.config.away,g.doc.config.competition,g.doc.config.date].join(' ').toLowerCase().includes(search11.toLowerCase())&&(!filter11||gameState13(g).status===filter11)).sort((a,b)=>b.updated.localeCompare(a.updated));
  h='<div class="search13"><label>Cerca nell’archivio<input id="search11" placeholder="Squadra, avversario, gara o data" value="'+esc(search11)+'"></label><label>Stato<select id="filter11"><option value="">Tutti gli stati</option>'+Object.entries(status11).map(([k,v])=>'<option value="'+k+'" '+(k===filter11?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+act11('Cerca','search','primary11')+'</div>'+heading13('Partite',matches.length+' risultati')+'<div class="gridCards13">'+(matches.map(g=>card11(g)).join('')||empty13('Nessuna partita trovata',games.length?'Prova un’altra ricerca o modifica lo stato.':'Le gare salvate su questo dispositivo compariranno qui.','archive'))+'</div>'+action13('Cestino ('+ms.trash.length+')','nav:Cestino','trash','link13');
 }
 if(page11==='Cestino')h=action13('Archivio','nav:Archivio','back','link13')+(archive.games.filter(g=>ms.trash.includes(g.id)).map(g=>'<article class="card11"><h3>'+esc(g.doc.config.home)+' – '+esc(g.doc.config.away)+'</h3>'+act11('Ripristina','restore:'+g.id)+' '+act11('Elimina definitivamente','purge:'+g.id)+'</article>').join('')||empty13('Il cestino è vuoto','Le partite spostate qui possono essere ripristinate.','trash'));
 if(page11==='Impostazioni')h=settings13();
 if(page11==='Nuova partita')h='<section class="block13 setup13">'+setup11()+'</section>';
 if(page11==='Partita')h=card11(archive.games.find(g=>g.id===archive.active))+heading13('Revisione post-partita')+'<div class="tiles11">'+[['Statistiche','stats9','bars'],['Tattica','tdash','court'],['Registro e correzioni','history','book'],['Esporta PDF / Excel','export10','file'],['Backup partita','export','box']].map(([t,id,ic])=>action13(t,'detail:'+id,ic)).join('')+'</div>';
 const names=['Home','Squadre','Archivio','Impostazioni'],icons=['home','teams','archive','settings'];
 const current=({'Nuova partita':'Home','Partita':'Archivio','Cestino':'Archivio','Rosa':'Squadre'})[page11]||page11;
 return '<div class="shell11"><header class="mast13">'+brand13()+'<span class="local13"><i></i> Archivio locale</span></header><nav class="nav11" aria-label="Navigazione principale">'+names.map((n,i)=>action13(n,'nav:'+n,icons[i],n===current?'active':'')).join('')+'</nav><div class="content11"><div class="title13"><h1>'+esc(page11)+'</h1></div>'+(msError||storageError||save11?'<p role="alert" class="warn13">'+esc(msError||storageError||save11)+'</p>':'')+h+'</div></div>'
}
function settings13(){return '<div class="settings13"><section class="block13"><h2>Aspetto</h2><label>Tema<select id="theme11"><option value="auto">Automatico</option><option value="light">Chiaro</option><option value="dark">Scuro</option></select></label><label><input id="large11" type="checkbox" '+(ms.large?'checked':'')+'> Caratteri grandi</label></section><section class="block13"><h2>Dati e backup</h2>'+action13('Scarica backup globale','backup','box','primary11')+'<label>Modalità<select id="importMode11"><option value="merge">Unione</option><option value="replace">Sostituzione completa</option></select></label><label>Importa backup JSON<input type="file" id="import11" accept=".json,application/json"></label></section><section class="block13"><h2>Archivio Beta 1.1</h2><p>Leggi il registro storico completo, salva una copia e crea una proiezione per la 2.0.</p><a class="button13" href="./storico/index.html">Apri archivio storico '+icon13('arrow')+'</a></section><section class="block13"><h2>Statistiche</h2>'+action13('Pesi statistici generali','weights','bars')+'</section><section class="block13"><h2>Installazione</h2><p>Su iPhone apri questo sito in Safari, tocca Condividi e scegli Aggiungi alla schermata Home. Apri l’app con connessione al primo avvio.</p><p id="offline13">Disponibilità offline in verifica…</p></section></div><p class="edition13">Volley Scout Pro 2.0 · Arena</p>'}
