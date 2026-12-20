// Each row contains a clue, a sentence, the answer and one or two alternatives.
const spinner=(()=>{
 const questions=[
 [
 ['The bus takes 20 minutes. The train takes 10 minutes for the same trip.','The train is ___ than the bus.','faster','slower'],
 ['My old bike cost £50. My new one cost £35.','My new bike was ___ than my old one.','cheaper','more expensive','heavier'],
 ['Ben is 140 cm tall. Sam is 130 cm tall.','Sam is ___ than Ben.','shorter','taller'],
 ['My bag weighs 3 kg. Yours weighs 5 kg.','Your bag is ___ than mine.','heavier','lighter','older'],
 ['It was 8°C yesterday. Today it is 15°C.','Today is ___ than yesterday.','warmer','colder'],
 ['I got 9 out of 10 in English and 6 out of 10 in maths.','My English score was ___ than my maths score.','better','worse','lower'],
 ['My sister is ten. I am eight.','I am ___ than my sister.','younger','older'],
 ['The yellow ribbon is 60 cm long. The red ribbon is 90 cm long.','The red ribbon is ___ than the yellow one.','longer','shorter','wider'],
 ['The first puzzle was hard. I finished the second one in a minute with no help.','The second puzzle was ___ than the first one.','easier','harder'],
 ['The street is full of noisy cars. The library is silent.','The library is ___ than the street.','quieter','louder','busier'],
 ['This box is too small for my toys. I need more space.','I need a ___ box.','bigger','smaller'],
 ['A sandwich costs £4. A bowl of soup costs £2.','The sandwich is ___ than the soup.','more expensive','cheaper','colder'],
 ['My old pencil case was black. This one has six bright colours.','My new pencil case is ___ than my old one.','more colourful','less colourful'],
 ['The shop had 10 customers on Monday and 80 on Friday.','The shop was ___ on Friday than on Monday.','busier','quieter','smaller'],
 ['This path has no cars. The road is dangerous.','The path is ___ than the road.','safer','more dangerous'],
 ['The first story was boring. I loved the second story and wanted to read more.','For me, the second story was ___ than the first.','more interesting','more boring','longer'],
 ['The blue balloon is full of air. Some air comes out.','Now the balloon is ___ than before.','smaller','bigger'],
 ['Leo took 15 minutes to run a kilometre. May took 10 minutes.','Leo was ___ than May.','slower','faster','taller'],
 ['I got 4 out of 10 today. Yesterday I got 8 out of 10.','My score today is ___ than my score yesterday.','worse','better'],
 ['This door is 90 cm wide. That door is 70 cm wide.','This door is ___ than that one.','wider','narrower','taller']
 ],
 [
 ['The red kite costs £8, the blue one costs £5 and the green one costs £12.','The blue kite is the ___ of the three.','cheapest','most expensive'],
 ['Three friends ran the same race. Ana finished in 12 seconds, Leo in 14 and Max in 16.','Ana was the ___ runner.','fastest','slowest','youngest'],
 ['The oak tree is 8 metres tall. The other two trees are 5 and 6 metres tall.','The oak tree is the ___ tree.','tallest','shortest'],
 ['A red bag weighs 2 kg, a blue one weighs 4 kg and a yellow one weighs 6 kg.','The yellow bag is the ___ one.','heaviest','lightest','biggest'],
 ['Tom is ten, Nina is seven and Jack is nine.','Nina is the ___ of the three.','youngest','oldest'],
 ['Mia got 10 points. Ben got 7 and Sara got 8. More points are better.','Mia got the ___ score.','best','worst','lowest'],
 ['Monday was 18°C, Tuesday was 24°C and Wednesday was 20°C.','Tuesday was the ___ day.','hottest','coldest'],
 ['One rope is 5 metres long. The other two are 3 metres and 2 metres long.','The 5-metre rope is the ___ one.','longest','shortest','heaviest'],
 ['Everyone solved puzzle B without help. Puzzles A and C were very hard.','Puzzle B was the ___ puzzle for our class.','easiest','hardest'],
 ['A toy train costs £25, a doll costs £15 and a ball costs £6.','The train is the ___ toy.','most expensive','cheapest','largest'],
 ['At the zoo, the lion is 12 years old, the bear is 8 and the tiger is 10.','The lion is the ___ animal of the three.','oldest','youngest'],
 ['The first dress is all white. The second is all blue. The third has every colour of the rainbow.','The third dress is the ___ one.','most colourful','least colourful','shortest'],
 ['The small box holds 4 balls, the middle one holds 8 and the big one holds 12.','The box for 12 balls is the ___ box.','biggest','smallest'],
 ['There are 5 people in the bakery, 9 in the bookshop and 40 in the supermarket.','The supermarket is the ___ shop right now.','busiest','quietest','oldest'],
 ['The school garden has no cars. The car park and the busy road are dangerous places to play.','The garden is the ___ place to play.','safest','most dangerous'],
 ['I gave the first film one star, the second four stars and the third five stars. Five stars means excellent.','For me, the first film was the ___ one.','worst','best','funniest'],
 ['The yellow pencil is 7 cm long. The other two pencils are 12 cm and 15 cm long.','The yellow pencil is the ___ one.','shortest','longest'],
 ['The red car finished the race last. The blue and green cars finished first and second.','The red car was the ___ car in the race.','slowest','fastest','cheapest'],
 ['Two stories made me feel bored. The third one was so exciting that I read it twice.','For me, the third story was the ___ one.','most interesting','most boring'],
 ['A rabbit weighs 2 kg, a cat weighs 4 kg and a dog weighs 10 kg.','The rabbit is the ___ of the three.','lightest','heaviest','tallest']
 ]
 ];
 const icons=[
  '🚆 🚲 📏 🎒 🌡️ 📝 🎂 🎀 🧩 📚 📦 🥪 🌈 🛍️ 🚗 📖 🎈 🏃 📝 🚪'.split(' '),
  '🪁 🏃 🌳 🎒 🎂 🏆 ☀️ 🪢 🧩 🚂 🦁 👗 📦 🛒 🌳 🎬 ✏️ 🚙 📖 🐇'.split(' ')
 ];
 const names=['Comparative','Superlative'];
 const fresh=k=>({pool:questions[k].map((_,i)=>i),last:null});
 const states=questions.map((_,k)=>fresh(k));
 const modal=$('wheelModal'),disc=$('disc');
 let k=-1,timer=null;
 const count=n=>n+' question'+(n===1?'':'s')+' left';
 function route(hash){
  if(timer!==null){clearTimeout(timer);timer=null}
  if(modal.open)modal.close();
  k=names.findIndex(name=>hash==='spin-'+name.toLowerCase());
  $('games').hidden=hash!=='games';
  $('wheelPlay').hidden=k<0;
  if(k<0&&hash!=='games')return false;
  $('learn').hidden=$('menu').hidden=true;
  document.body.classList.remove('super');
  $('home').href=k<0?'#menu':'#games';
  $('home').textContent=k<0?'⬅️ Activities':'⬅️ Spinner';
  document.title=(k<0?'Spinner':names[k]+' Spinner')+' · Unit 4';
  states.forEach((s,i)=>$('pool'+i).textContent=count(s.pool.length));
  if(k>=0)draw();
  window.scrollTo(0,0);
  return true;
 }
 function lock(busy){
  const s=states[k];
  $('spinNow').disabled=$('spinAgain').disabled=busy||!s.pool.length;
  $('wheelReset').disabled=busy;
  $('wheelLast').disabled=busy||s.last===null;
 }
 function draw(){
  const {pool,last}=states[k],n=pool.length;
  $('wheelName').textContent=names[k]+' Spinner';
  $('wheelSize').textContent=$('size').textContent;
  $('wheelCount').textContent=n?count(n):'🏆 All done!';
  $('wheelHint').textContent=n?'Spin the wheel. Use the clue to choose the missing word.':'Reset the wheel to play again.';
  $('wheelLast').hidden=last===null;
  $('spinAgain').hidden=!n;
  $('spinNow').hidden=!n;
  lock(false);
  if(!n)return;
  const colors=['#ffd470','#9edfea','#d2b5f5','#ffaec5','#b8e0b1'];
  const step=360/n;
  disc.style.transition='none';
  disc.style.transform='rotate('+(last===null?0:-(pool.indexOf(last)+.5)*step)+'deg)';
  disc.style.background='conic-gradient('+pool.map((_,i)=>{
   const c=colors[i===n-1&&i%5===0?2:i%5];
   return c+' '+i*step+'deg '+(i+1)*step+'deg';
  }).join(',')+')';
  disc.innerHTML=pool.map((id,i)=>{
   const a=(i+.5)*step,r=a*Math.PI/180;
   return '<b style="left:'+(50+39*Math.sin(r))+'%;top:'+(50-39*Math.cos(r))+'%;transform:translate(-50%,-50%) rotate('+(last===null?0:(pool.indexOf(last)+.5)*step)+'deg)">'+(id+1)+'<i>'+icons[k][id]+'</i></b>';
  }).join('');
 }
 function spin(){
  const s=states[k];
  if(timer!==null||!s.pool.length||modal.open)return;
  const choices=s.pool.filter(id=>id!==s.last);
  const id=choices.length?choices[Math.floor(Math.random()*choices.length)]:s.pool[0];
  const target=-(s.pool.indexOf(id)+.5)*360/s.pool.length;
  const ms=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:3000;
  lock(true);
  disc.style.transition='transform '+ms+'ms cubic-bezier(.13,.65,.13,1)';
  disc.style.transform='rotate('+(target+1440)+'deg)';
  timer=setTimeout(()=>{
   timer=null;s.last=id;draw();show();
  },ms+50);
 }
 function show(){
  const id=states[k].last;
  if(id===null||timer!==null)return;
  const [clue,line,answer,...others]=questions[k][id];
  const options=$('wheelOptions'),feedback=$('wheelFeedback');
  $('wheelTitle').textContent=names[k]+' · Question '+(id+1);
  $('wheelClue').textContent=clue;
  $('wheelSentence').textContent=line;
  feedback.textContent='';
  options.replaceChildren();
  others.splice(Math.floor(Math.random()*(others.length+1)),0,answer);
  for(const word of others){
   const btn=document.createElement('button');
   btn.textContent=word;
   btn.onclick=()=>{
    btn.disabled=true;
    if(word!==answer){
     btn.className='miss';feedback.textContent='Try again! Read the clue.';
     feedback.style.color='#98370f';return;
    }
    btn.className='hit';
    for(const option of options.children)option.disabled=true;
    $('wheelSentence').textContent=line.replace('___',answer);
    feedback.style.color='#006657';feedback.textContent='🌟 Well done!';
    $('wheelKeep').focus();
   };
   options.append(btn);
  }
  modal.showModal();
  modal.scrollTop=0;
 }
 $('wheelSize').onclick=()=>{$('size').click();$('wheelSize').textContent=$('size').textContent};
 $('spinNow').onclick=$('spinAgain').onclick=spin;
 $('wheelLast').onclick=show;
 $('wheelReset').onclick=()=>{states[k]=fresh(k);draw()};
 $('wheelClose').onclick=$('wheelKeep').onclick=()=>modal.close();
 $('wheelRemove').onclick=()=>{
  const s=states[k];
  s.pool=s.pool.filter(id=>id!==s.last);
  s.last=null;modal.close();draw();
  $(s.pool.length?'spinNow':'wheelReset').focus();
 };
 return {route};
})();
