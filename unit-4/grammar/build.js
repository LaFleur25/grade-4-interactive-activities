const builder=(()=>{
 const sets=[
 {key:'comparative',name:'Comparative',icon:'⚖️',intro:'Compare two people or things.',items:[
 ['A train is longer than a car.','Use longer than to compare two things.'],
 ['My bag is heavier than yours.','Heavy changes to heavier. Use than before yours.'],
 ['An elephant is bigger than a mouse.','Use bigger than between the two animals.'],
 ['The red pen is cheaper than mine.','Put cheaper before than.'],
 ['My bike is faster than yours.','Use faster than to compare the bikes.'],
 ['This room is larger than ours.','Use larger than before ours.'],
 ['A bike is more expensive than a kite.','Use more expensive than.'],
 ['Your score is better than mine.','Good changes to better when you compare two scores.'],
 ['This book is more interesting than mine.','Put more before interesting and than after it.'],
 ['The weather is worse than before.','Bad changes to worse. Put than after worse.'],
 ['My ruler is shorter than yours.','Use shorter than to compare lengths.'],
 ['This street is wider than ours.','Wide ends in e. Use wider than.'],
 ['My brother is younger than me.','Put younger before than.'],
 ['This puzzle is easier than that one.','Change easy to easier before than.'],
 ['A feather is lighter than a stone.','Use lighter than to compare weights.']
 ]},
 {key:'superlative',name:'Superlative',icon:'🏆',intro:'Compare one person or thing with a group.',items:[
 ['This is the tallest tree in the park.','Put the before tallest.'],
 ['This is the smallest shoe in the shop.','Use the smallest before shoe.'],
 ['This is the easiest game of all.','Use the easiest before game.'],
 ['It is the hottest day of the year.','Use the hottest before day.'],
 ['She is the youngest child in our family.','Put the youngest before child.'],
 ['It is the safest place in town.','Use the safest before place.'],
 ['This is the most colourful bag here.','Use the most before colourful.'],
 ['This is the worst film of all.','Use the worst before film.'],
 ['It is the most expensive toy in the shop.','Put the most before expensive.'],
 ['This is the best day of my life.','Use the best before day.'],
 ['This is the largest room in our house.','Use the largest before room.'],
 ['He is the fastest runner in our class.','Put the fastest before runner.'],
 ['This is the heaviest box of all.','Heavy changes to the heaviest.'],
 ['It is the most interesting story here.','Put the most before interesting.'],
 ['This is the cheapest hat in the shop.','Put the cheapest before hat.']
 ]},
 {key:'mixed',name:'Mixed',icon:'🔀',intro:'Practise both forms together.',items:[
 ['My pencil is longer than yours.','Use longer than to compare two pencils.'],
 ['This is the biggest cake here.','Put the biggest before cake.'],
 ['It is the busiest street in town.','Busy changes to the busiest.'],
 ['Your picture is more colourful than mine.','Use more colourful than to compare the pictures.'],
 ['A rabbit is faster than a tortoise.','Use faster than between the two animals.'],
 ['This is the best book of all.','Use the best before book.'],
 ['This path is safer than that one.','Use safer than to compare two paths.'],
 ['It is the most expensive dress here.','Put the most before expensive.'],
 ['My school bag is heavier than yours.','Use heavier than to compare the bags.'],
 ['This is the longest river in our country.','Put the longest before river.'],
 ['Her score is worse than mine.','Use worse than to compare the two scores.'],
 ['This is the coldest day of the year.','Put the coldest before day.'],
 ['My sister is taller than me.','Use taller than to compare two people.'],
 ['The blue kite is cheaper than yours.','Put cheaper before than.'],
 ['She is the happiest girl in the class.','Happy changes to the happiest.']
 ]}
 ];
 function newTask([sentence,hint]){
  const words=sentence.slice(0,-1).split(' '),bank=words.map((_,i)=>i);
  for(let i=bank.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[bank[i],bank[j]]=[bank[j],bank[i]];
  }
  if(bank.every((id,i)=>words[id]===words[i]))bank.push(bank.shift());
  return {sentence,hint,words,bank,chosen:[],checked:false,solved:false};
 }
 const sessions=sets.map(set=>({tasks:set.items.map(newTask),index:0,ended:false,started:false}));
 let active=null,selected=null,drag=null;

 const task=()=>active.tasks[active.index],answer=$('answer'),bank=$('bank');
 const read=t=>t.chosen.map(id=>t.words[id]).join(' ').toLowerCase();
 const valid=t=>read(t)===t.sentence.slice(0,-1).toLowerCase();
 function move(list,from,to){
  if(from===to||from<0||to<0||to>=list.length)return;
  list.splice(to,0,list.splice(from,1)[0]);
 }
 function button(id){
  const el=document.createElement('button');
  el.type='button';el.className='tile';el.textContent=task().words[id];el.dataset.id=id;
  return el;
 }
 function controls(){
  const pos=task().chosen.indexOf(selected);
  $('moves').hidden=pos<0;$('help').hidden=pos>=0;
  $('left').disabled=pos<=0;$('right').disabled=pos===task().chosen.length-1;
  for(const el of answer.children)el.setAttribute('aria-pressed',String(+el.dataset.id===selected));
 }
 function paint(){
  const t=task(),total=active.tasks.filter(x=>x.solved).length;
  $('stars').textContent='⭐ '+total+' / '+active.tasks.length;
  $('count').textContent='Sentence '+(active.index+1)+' of '+active.tasks.length;
  $('progress').style.width=(active.index+1)*100/active.tasks.length+'%';
  for(const el of bank.children){
   const used=t.chosen.includes(+el.dataset.id);
   el.classList.toggle('used',used);el.disabled=used;
  }
  answer.replaceChildren(...t.chosen.map(button));controls();
  $('prev').disabled=active.index===0;$('next').textContent=active.index===active.tasks.length-1?'Results ⭐':'Next →';
  $('clear').disabled=!t.chosen.length;
  const msg=$('comment');msg.className='';msg.textContent='';
  if(t.checked){
   msg.className='mcBox'+(t.solved?' good':'');
   const left=t.words.length-t.chosen.length;
   msg.textContent=t.solved?'🌟 Well done! '+t.sentence:left?'Use '+left+' more word'+(left===1?'':'s')+'.':'Try again. '+t.hint;
  }
 }
 function edit(id=null){
  selected=id;task().solved=false;task().checked=false;paint();
 }
 function navigate(n){
  cancel();active.index=n;selected=null;active.ended=false;
  $('play').hidden=false;$('end').hidden=true;
  bank.replaceChildren(...task().bank.map(button));paint();
  window.scrollTo(0,0);
 }
 bank.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el||drag||task().chosen.includes(+el.dataset.id))return;
  task().chosen.push(+el.dataset.id);edit();
 });
 let suppressUntil=0;
 answer.addEventListener('click',e=>{
  const el=e.target.closest('button');if(!el||drag||(e.detail&&performance.now()<suppressUntil))return;
  selected=selected===+el.dataset.id?null:+el.dataset.id;controls();
 });
 function shift(dir){
  const list=task().chosen,i=list.indexOf(selected);
  if(i<0||i+dir<0||i+dir>=list.length)return;
  move(list,i,i+dir);edit(selected);
 }
 $('left').onclick=()=>shift(-1);$('right').onclick=()=>shift(1);
 $('remove').onclick=()=>{task().chosen=task().chosen.filter(id=>id!==selected);edit()};
 answer.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Delete','Backspace'].includes(e.key))return;
  e.preventDefault();selected=+e.target.dataset.id;
  if(e.key.startsWith('Arrow')){
   shift(e.key==='ArrowLeft'?-1:1);controls();
   answer.children[task().chosen.indexOf(selected)].focus();
  }else $('remove').click();
 });
 // Find the nearest insertion point, including on wrapped rows.
 function destination(rects,x,y,from){
  let best=Infinity,target=from;
  rects.forEach((r,i)=>{
   const dx=Math.max(0,r.left-x,x-r.right),dy=Math.max(0,r.top-y,y-r.bottom);
   const score=dx*dx+dy*dy*4;
   if(score<best){best=score;target=i}
  });
  return target;
 }
 function clearMarks(){for(const el of answer.children)el.classList.remove('before','after','moving')}
 function cancel(){
  if(!drag)return;
  clearTimeout(drag.timer);drag.ghost?.remove();clearMarks();drag=null;
 }
 function point(x,y){
  if(!drag?.ghost)return;
  const d=drag,rect=answer.getBoundingClientRect();
  d.ghost.style.left=x+'px';d.ghost.style.top=y+'px';
  clearMarks();d.el.classList.add('moving');
  d.to=(x<rect.left-20||x>rect.right+20||y<rect.top-36||y>rect.bottom+36)?d.from:
   destination(Array.from(answer.children,el=>el.getBoundingClientRect()),x,y,d.from);
  if(d.from!==d.to)answer.children[d.to].classList.add(d.to<d.from?'before':'after');
 }
 function lift(){
  if(!drag||drag.ghost)return;
  const d=drag;
  d.ghost=d.el.cloneNode(true);d.ghost.className='tile ghost';
  d.ghost.setAttribute('aria-hidden','true');d.ghost.tabIndex=-1;
  d.ghost.style.fontSize=getComputedStyle(d.el).fontSize;
  document.body.append(d.ghost);point(d.x,d.y);
 }
 function start(el,x,y,touch){
  if(!el||drag)return;
  const from=task().chosen.indexOf(+el.dataset.id);if(from<0)return;
  drag={el,x,y,from,to:from,touch,timer:setTimeout(lift,touch?320:200)};
 }
 function motion(e,x,y){
  if(!drag)return;
  if(!drag.ghost&&Math.hypot(x-drag.x,y-drag.y)>8){
   if(drag.touch){cancel();return}
   lift();
  }
  if(drag?.ghost){if(e.cancelable)e.preventDefault();point(x,y)}
 }
 function finish(e){
  if(!drag)return;
  const {from,to,ghost,el}=drag;cancel();
  if(!ghost)return;
  if(e.cancelable)e.preventDefault();
  suppressUntil=performance.now()+350;
  if(from!==to){move(task().chosen,from,to);edit()}
  else{selected=+el.dataset.id;controls()}
 }
 // Let a normal touch scroll. Only capture the gesture after a long press.
 answer.addEventListener('touchstart',e=>{
  if(e.touches.length!==1){cancel();return}
  const p=e.touches[0];start(e.target.closest('button'),p.clientX,p.clientY,true);
 },{passive:true});
 answer.addEventListener('touchmove',e=>{
  if(e.touches.length!==1){cancel();return}
  const p=e.touches[0];motion(e,p.clientX,p.clientY);
 },{passive:false});
 answer.addEventListener('touchend',finish,{passive:false});
 answer.addEventListener('touchcancel',cancel);
 answer.addEventListener('contextmenu',e=>{if(drag)e.preventDefault()});
 answer.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||e.button!==0||!e.isPrimary)return;
  start(e.target.closest('button'),e.clientX,e.clientY,false);
 });
 window.addEventListener('pointermove',e=>{if(drag&&!drag.touch&&e.pointerType!=='touch')motion(e,e.clientX,e.clientY)});
 window.addEventListener('pointerup',e=>{if(drag&&!drag.touch&&e.pointerType!=='touch')finish(e)});
 window.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')cancel()});
 window.addEventListener('blur',cancel);window.addEventListener('resize',cancel);
 $('clear').onclick=()=>{task().chosen=[];edit()};
 $('check').onclick=()=>{const t=task();t.checked=true;t.solved=valid(t);selected=null;paint();$('comment').scrollIntoView({block:'nearest'})};
 $('prev').onclick=()=>{if(active.index)navigate(active.index-1)};
 $('next').onclick=()=>{
  if(active.index<active.tasks.length-1){navigate(active.index+1);return}
  results();
 };
 function results(){
  active.ended=true;$('play').hidden=true;$('end').hidden=false;
  const total=active.tasks.filter(t=>t.solved).length;
  $('score').textContent=total===active.tasks.length?'🌟 All '+active.tasks.length+' sentences are correct!':'You solved '+total+' of '+active.tasks.length+' sentences. You can finish the others now.';
  $('review').hidden=total===active.tasks.length;window.scrollTo(0,0);
 };
 $('review').onclick=()=>navigate(Math.max(0,active.tasks.findIndex(t=>!t.solved)));
 $('restart').onclick=()=>{active.tasks=sets[sessions.indexOf(active)].items.map(newTask);navigate(0)};
 function sync(){
  $('bSize').textContent=$('size').textContent;
  $('bSize').setAttribute('aria-pressed',$('size').getAttribute('aria-pressed'));
  $('bFull').hidden=!document.fullscreenEnabled;$('bFull').textContent=$('full').textContent;
 }
 $('bSize').onclick=()=>$('size').click();
 $('bFull').onclick=()=>$('full').click();
 $('size').addEventListener('click',sync);document.addEventListener('fullscreenchange',sync);
 function route(hash){
  cancel();
  const menu=hash==='build';
  const id=sets.findIndex(set=>hash==='build-'+set.key);
  $('buildSets').hidden=!menu;$('build').hidden=id<0;
  if(!menu&&id<0)return false;
  $('menu').hidden=true;$('learn').hidden=true;
  $('home').href=menu?'#menu':'#build';
  $('home').textContent=menu?'← 🌟 Activities':'← 🧩 All sets';
  document.body.classList.remove('super');
  if(menu){
   document.title='Build the Sentence · Unit 4';
   $('buildCards').innerHTML=sets.map((set,i)=>{
    const s=sessions[i],solved=s.tasks.filter(t=>t.solved).length;
    const status=s.started?'⭐ '+solved+' / '+s.tasks.length+' solved':s.tasks.length+' sentences';
    const action=s.ended?'See results':s.started?'Continue':'Start';
    return '<a class="setcard" href="#build-'+set.key+'"><span class="symbol">'+set.icon+'</span><span class="label">Set '+(i+1)+'</span><h3>'+set.name+'</h3><p>'+set.intro+'</p><small>'+status+'</small><b>'+action+' →</b></a>';
   }).join('');
  }else{
   active=sessions[id];active.started=true;
   $('bTitle').textContent=sets[id].icon+' '+sets[id].name;
   document.title=sets[id].name+' · Build the Sentence';
   sync();
   if(active.ended){paint();results()}else navigate(active.index);
  }
  window.scrollTo(0,0);return true;
 }
 return {route};
})();
