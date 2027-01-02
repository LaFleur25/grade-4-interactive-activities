'use strict';
const $=id=>document.getElementById(id);
const app=$('app'), jump=$('jump');
const categories=['Compare','Fix it','Say it','Think','Look','Fill in'];
const total=activities.reduce((n,g)=>n+g.questions.length,0);
const key='g4.unit4.challenge.v1';
const fresh=()=>({pos:0,earned:[],solved:[],finished:false,drawn:false,last:-1});
let sessions=activities.map(fresh),large=false;
try {
  const saved=JSON.parse(sessionStorage.getItem(key));
  if(saved && saved.games?.length===activities.length){sessions=saved.games;large=saved.large}
} catch {}
function save(){
  try {sessionStorage.setItem(key,JSON.stringify({games:sessions,large}))} catch {}
}
let index=-1,game,state,question,currentOrder=[],repair=false,answered=false,timer;
const isWheel=()=>index===5;
const count=()=>sessions.reduce((n,s)=>n+s.earned.length,0);
const star=Art.star();
function syncStars(){
  $('stars').innerHTML=star+'<b>'+count()+' / '+total+'</b><span class="sr"> stars collected</span>';
}
function syncZoom(){
  document.body.classList.toggle('large',large);
  $('zoom').textContent=large?'A−':'A+';
  $('zoom').setAttribute('aria-pressed',String(large));
  $('zoom').setAttribute('aria-label',large?'A− Standard text':'A+ Large text');
}
syncZoom();
$('zoom').onclick=()=>{large=!large;syncZoom();save()};
$('full').hidden=!document.fullscreenEnabled;
$('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{$('full').hidden=true}
};
document.addEventListener('fullscreenchange',()=>$('full').setAttribute('aria-pressed',String(!!document.fullscreenElement)));
function focusMain(){
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function home(){
  document.title='Challenge Zone · Unit 4 Grammar Lab';
  $('parent').href='index.html';
  $('parent').innerHTML='<span aria-hidden="true">📚</span> Grammar Lab';
  app.innerHTML=`<header class="intro">
    <div><span class="flag">Unit 4 · Part 2</span>
    <h1>Challenge Zone</h1>
    <p>Comparatives &amp; Superlatives</p></div>
    <div class="pals">${Art.hero()}</div>
  </header>
  <section class="board" aria-labelledby="choose">
    <div class="caption"><h2 id="choose">Choose a challenge</h2><span>${star} Solve a question to earn a star.</span></div>
    <div class="grid">${activities.map((g,i)=>{
      const n=sessions[i].earned.length,max=g.questions.length;
      return `<a class="tile t${i}" href="#${g.id}">
        <span class="art">${Art.badge(i)}</span>
        <span class="smallScore">${star} ${n} / ${max}</span>
        <h3>${g.name}</h3><span class="info">${g.info}</span>
        <span class="arrow" aria-hidden="true">→</span>
      </a>`
    }).join('')}</div>
  </section>`;
}
function route(){
  if(jump.open)jump.close();
  clearTimeout(timer);timer=null;
  index=activities.findIndex(g=>g.id===location.hash.substring(1));
  game=activities[index];state=sessions[index];
  syncStars();
  if(!game)home();
  else{
    document.title=game.name+' · Challenge Zone';
    $('parent').href='#menu';
    $('parent').innerHTML='<span aria-hidden="true">🎮</span> Challenges';
    if(state.finished)finish();
    else if(isWheel()&&!state.drawn)wheelMenu();
    else play();
  }
  focusMain();
}
window.addEventListener('hashchange',route);
function head(sub,allowJump=true){
  return `<div class="gameHead t${index}">
    <div class="mini">${Art.badge(index)}</div>
    <div><h1>${game.name}</h1><p>${sub}</p></div>
    ${allowJump?`<button class="count" id="pick" aria-haspopup="dialog" title="Choose a question">Questions <span>${state.pos+1} / ${game.questions.length} ▾</span></button>`:''}
  </div>`;
}
function showJump(){
  $('jumpInner').innerHTML=`<div class="caption"><h2 id="jumpTitle">Choose a question</h2><button id="dismiss" aria-label="Close">✕</button></div>
  <p>Stars show the questions you have solved.</p>
  <div class="numbers">${game.questions.map((item,i)=>`<button class="number" data-number="${i}" aria-label="Question ${i+1}${state.earned.includes(i)?', star earned':''}" ${state.pos===i?'aria-current="step"':''}>${i+1}${state.earned.includes(i)?star:''}</button>`).join('')}</div>`;
  $('dismiss').onclick=()=>jump.close();
  jump.querySelectorAll('[data-number]').forEach(b=>b.onclick=()=>{jump.close();go(+b.dataset.number)});
  jump.showModal();
}
function go(n){
  if(n<0||n>=game.questions.length)return;
  state.pos=n;state.drawn=true;save();play();focusMain();
}
function shuffle(a){
  const list=a.slice();
  for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  return list;
}
function sceneHTML(q){
  const clickable=!q.illustration;
  const tag=clickable?'button':'div';
  const landscape=index===1?'store':index===4?['park','water','cafe','park','store'][q.scene]:'sky';
  return `<div class="scene ${landscape}">${q.cards.map((c,i)=>
    `<${tag} class="subject" ${clickable?'data-option="'+i+'"':''}>
      <span class="object">${Art.object(c.kind,c.i,c.scale,c.offset)}</span>
      <span class="name">${c.name}</span>
      <span class="facts">${c.facts.map(f=>'<span>'+f+'</span>').join('')}</span>
    </${tag}>`).join('')}</div>`;
}
function play(){
  question=game.questions[state.pos];repair=false;answered=false;
  const q=question;
  let desc=q.doctor?'Is this sentence correct?':q.place||'Complete the sentence. Keep the same meaning.';
  if(index===1)desc+=' · Which one can I buy?';
  if(index===4)desc+=' · Picture '+(q.scene+1)+' of 5';
  if(isWheel())desc=categories[q.category]+' · '+(q.doctor?desc:q.place||'Choose the best answer.');
  const pickScene=q.cards&&!q.illustration;
  app.innerHTML=`<section class="play board">${head(desc,!isWheel())}
    <div class="bodyQ ${q.cards?'visual':'written'}">
      ${q.context?`<p class="context">${q.context}</p>`:''}
      <p class="prompt" id="prompt">${q.prompt.replace('___','<span class="gap" aria-label="blank">___</span>')}</p>
      ${q.cards?sceneHTML(q):''}
      <div id="answers" class="answers" ${pickScene?'hidden':''}></div>
      <div class="foot">
        <div role="status" aria-live="polite" id="feedback"></div>
        <div class="controls">
          <button id="hint">💡 Hint</button>
          ${isWheel()?'<button id="spinBack">Back to wheel</button>':'<button id="prev" '+(!state.pos?'disabled':'')+'>← Back</button>'}
          <button id="next" class="next"></button>
        </div>
      </div>
    </div>
  </section>`;
  if(pickScene){currentOrder=q.opts;bindAnswers()}
  else choices(q.doctor?['Correct','Fix it']:shuffle(q.opts));
  if($('pick'))$('pick').onclick=showJump;
  $('hint').onclick=()=>message(false,q.hint);
  if(isWheel())$('spinBack').onclick=()=>{state.drawn=false;save();wheelMenu();focusMain()};
  else $('prev').onclick=()=>go(state.pos-1);
  $('next').onclick=next;
  updateNext();
}
function onlyLastLeft(){
  return !isWheel()&&state.pos===game.questions.length-1&&state.solved.length===state.pos&&!state.solved.includes(state.pos);
}
function updateNext(){
  const done=state.solved.length===game.questions.length;
  const last=state.pos===game.questions.length-1;
  $('next').textContent=done?'Finish ★':isWheel()?'Spin again ↻':onlyLastLeft()?'Challenges':last?'Keep going ↻':'Next →';
}
function choices(list){
  currentOrder=list;
  $('answers').innerHTML=list.map((x,i)=>`<button class="choice" data-option="${i}"><span class="letter">${'ABC'[i]}</span><span>${x}</span></button>`).join('');
  bindAnswers();
}
function bindAnswers(){
  app.querySelectorAll('[data-option]').forEach(btn=>btn.onclick=()=>answer(btn));
}
function message(ok,txt,title='Try this'){
  $('feedback').className=ok?'positive':'guide';
  $('feedback').innerHTML=`<strong>${ok?star:'💡 '}${title}</strong> ${txt}`;
}
function answer(btn){
  if(answered)return;
  const q=question,value=currentOrder[Number(btn.dataset.option)];
  if(q.doctor&&!repair&&q.part&&value==='Fix it'){
    repair=true;
    $('prompt').innerHTML=q.line.replace('[','<mark>').replace(']','</mark>');
    app.querySelector('.gameHead p').textContent='Choose the right words for the yellow part.';
    choices(shuffle(q.opts));
    $('feedback').textContent='';$('feedback').className='';
    app.querySelector('[data-option]').focus({preventScroll:true});
    return;
  }
  if(value!==q.answer){
    message(false,q.hint,'Have another look.');
    $('feedback').scrollIntoView({block:'nearest'});
    return;
  }
  answered=true;
  const won=!state.earned.includes(state.pos);
  if(won)state.earned.push(state.pos);
  if(!state.solved.includes(state.pos))state.solved.push(state.pos);
  save();syncStars();
  app.querySelectorAll('[data-option]').forEach(b=>b.disabled=true);
  btn.classList.add('hit');
  if(repair)$('prompt').innerHTML=q.line.replace('['+q.part+']','<mark class="fixed">'+value+'</mark>');
  if(q.prompt.includes('___'))$('prompt').innerHTML=q.prompt.replace('___','<mark class="fixed">'+value+'</mark>');
  message(true,q.why,won?'Star earned!':'Well done!');
  $('hint').hidden=true;
  updateNext();
  $('next').focus({preventScroll:true});
  app.querySelector('.foot').scrollIntoView({block:'nearest'});
}
function next(){
  const n=game.questions.length;
  if(state.solved.length===n){finish();return}
  if(isWheel()){
    state.drawn=false;save();wheelMenu();focusMain();spin();return;
  }
  if(onlyLastLeft()){location.hash='menu';return}
  let id=(state.pos+1)%n;
  if(state.pos===n-1||answered)while(state.solved.includes(id)) id=(id+1)%n;
  go(id);
}
function finish(){
  state.finished=true;save();
  const following=activities[(index+1)%activities.length];
  app.innerHTML=`<section class="board finish">
    <div class="pals">${Art.hero()}</div><h1>Brilliant work!</h1>
    <p>You finished ${game.name}.</p>
    <p class="earned">${star} ${state.earned.length} stars collected</p>
    <div class="controls"><button id="again">Play again</button><a class="next" href="#${following.id}">${following.name} →</a></div>
    <a class="all" href="#menu">All challenges</a></section>`;
  $('again').onclick=()=>{sessions[index]={...fresh(),earned:state.earned.slice()};save();route()};
  focusMain();
}
function wheelMenu(){
  const left=game.questions.length-state.solved.length;
  app.innerHTML=`<section class="board play">${head('Spin for a question. Take your time!',false)}
   <div class="spinLayout">
    <button class="wheel" id="wheel" aria-description="Spin for a question">
      <span class="pointer"></span>
      <span id="disc" aria-hidden="true">${Art.wheel()}${categories.map((label,i)=>`<span class="segment" style="left:${50+27.6*Math.sin(i*Math.PI/3)}%;top:${50-27.6*Math.cos(i*Math.PI/3)}%">${label}</span>`).join('')}</span>
      <span class="spinCap">SPIN</span>
    </button>
    <div class="spinInfo">
      <h2>${left} question${left===1?'':'s'} left</h2>
      <p>Solve a question to earn a star. You can always ask for a hint or spin again.</p>
      <div class="controls"><button id="spinBtn" class="next">Spin the wheel</button>
      ${state.last>=0?'<button id="last">Last question</button>':''}</div>
      <p id="spinLive" role="status"></p>
    </div>
   </div></section>`;
  if($('last'))$('last').onclick=()=>go(state.last);
  $('wheel').onclick=$('spinBtn').onclick=spin;
}
function spin(){
  if(timer)return;
  const pool=game.questions.map((_,i)=>i).filter(i=>!state.solved.includes(i));
  if(!pool.length){finish();return}
  const nextId=shuffle(pool).find(i=>i!==state.last)??pool[0];
  const category=game.questions[nextId].category;
  const ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2150;
  app.querySelectorAll('.spinLayout button').forEach(b=>b.disabled=true);
  $('spinLive').textContent='Spinning…';
  const angle=1440-60*category;
  const transition='transform '+ms+'ms cubic-bezier(.17,.66,.18,1)';
  // Lay out the new wheel before spinning, including on the next question.
  const disc=$('disc');
  disc.getBoundingClientRect();
  disc.style.transition=transition;
  disc.style.transform='rotate('+angle+'deg)';
  disc.querySelectorAll('.segment').forEach(label=>{
    label.style.transition=transition;
    label.style.transform='translate(-50%,-50%) rotate('+(-angle)+'deg)';
  });
  timer=setTimeout(()=>{
    $('spinLive').textContent=categories[category]+'!';
    timer=setTimeout(()=>{timer=null;state.last=nextId;go(nextId)},ms?450:0);
  },ms);
}
route();
