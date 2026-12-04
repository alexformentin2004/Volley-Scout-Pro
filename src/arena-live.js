// The RC4 handlers remain the only writers of match events.
const arenaRender=render;
render=function(){
 arenaRender();const root=$('app');if(!root.classList.contains('modernLive'))return;
 const score=root.querySelector('.score'),brand=root.querySelector('.brand');
 if(brand){brand.firstElementChild.innerHTML='<i class="liveDot13"></i> SCOUT LIVE';brand.lastElementChild.textContent=status11[s.status]||s.status}
 if(score){const digits=score.querySelector('b');digits.innerHTML='<span>'+s.seq.score[0]+'</span><i>:</i><span>'+s.seq.score[1]+'</span>';
  score.setAttribute('aria-label',doc.config.home+' '+s.seq.score[0]+', '+doc.config.away+' '+s.seq.score[1])}
 const current=root.querySelector('.current>span');if(current)current.textContent=s.status==='live'?'Prossimo tocco':'Stato partita';
 const bottom=root.querySelector('.bottom');if(bottom){bottom.setAttribute('aria-label','Strumenti di gara');const icons=['changes','shield','court','bars','dots'];Array.from(bottom.children).forEach((b,i)=>b.insertAdjacentHTML('afterbegin',icon13(icons[i])))}
 const panel=root.querySelector('.sheet');if(!panel)return;
 panel.dataset.view=sheet;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
 const title=panel.querySelector('h2');if(title){title.id='sheet13title';panel.setAttribute('aria-labelledby',title.id)}
 const overlay=panel.parentElement;Array.from(root.children).forEach(el=>{if(el!==overlay)el.inert=true});
 if(sheet==='stats9'){
  const grid=panel.querySelector('.setupgrid'),advanced=document.createElement('details');
  if(grid){const summary=document.createElement('summary');summary.textContent='Altri filtri';advanced.append(summary);advanced.className='filters13';
   const extra=document.createElement('div');extra.className='setupgrid';advanced.append(extra);
   for(const field of Array.from(grid.children)){const input=field.querySelector('select');if(input?.id.startsWith('sf-')&&!['sf-set','sf-player'].includes(input.id))extra.append(field)}
   if(extra.childElementCount){advanced.open=Object.keys(sf).some(k=>!['set','player'].includes(k)&&!!sf[k]);grid.after(advanced)}
  }
 }
 if(['sub','libero'].includes(sheet)){
  const players=M.visible(s);const court=document.createElement('div');court.className='lineup13';court.setAttribute('aria-label','Formazione effettiva');
  for(const z of M.order){const player=person(players[z-1]);const cell=document.createElement('span');cell.textContent='Z'+z+' · #'+player.id;court.append(cell)}title?.after(court);
 }
};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sheet&&!document.querySelector('dialog[open]')){document.querySelector('.sheet [data-act="close"]')?.click();return}
 if(e.key==='Tab'&&sheet){const panel=document.querySelector('.sheet');if(!panel)return;const controls=Array.from(panel.querySelectorAll('button:not(:disabled),[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]')).filter(el=>el.getClientRects().length);
 if(!controls.length)return;if(!panel.contains(document.activeElement)||(e.shiftKey&&document.activeElement===controls[0])||(!e.shiftKey&&document.activeElement===controls.at(-1))){e.preventDefault();(e.shiftKey?controls.at(-1):controls[0]).focus()}}
});
render();
