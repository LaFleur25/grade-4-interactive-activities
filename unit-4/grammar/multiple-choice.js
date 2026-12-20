const banks = [
 [
  {"type":"C","q":"A bus is ___ than a car. (long)","options":["longest","the longest","long","longer"],"key":3,"why":"We compare two things. Add -er to long before than."},
  {"type":"C","q":"My ruler is shorter ___ your ruler.","options":["the","then","that","than"],"key":3,"why":"Use than to introduce the second thing you compare."},
  {"type":"C","q":"My box is ___ than yours. (large)","options":["large","larger","largest","more large"],"key":1,"why":"Large ends in e. Just add -r."},
  {"type":"C","q":"Mia: My bike is too slow.~Sam: You need a ___ one to get to school more quickly!","options":["faster","bigger","longer","heavier"],"key":0,"why":"More quickly means faster. A bigger bike may still be slow."},
  {"type":"C","q":"It is ___ today than it was yesterday. (hot)","options":["more hot","hotter","hottest","hoter"],"key":1,"why":"Double the t and add -er. We are comparing two days."},
  {"type":"C","q":"My old bag was heavy. This one is even ___. (heavy)","options":["heaviest","the heaviest","heavyer","heavier"],"key":3,"why":"Even makes the comparison stronger. Change y to i and add -er."},
  {"type":"C","q":"Ben: My school bag is too heavy.~Dad: Try this one. It weighs less. It’s ___.","options":["heavier","longer","darker","lighter"],"key":3,"why":"A bag that weighs less is lighter."},
  {"type":"C","q":"A car is usually ___ than a bike. (expensive)","options":["most expensive","expensive","more expensive","the most expensive"],"key":2,"why":"Use more before a long adjective when you compare two prices."},
  {"type":"C","q":"A red pencil is 10 cm long. A blue pencil is 15 cm long.~The blue pencil is ___ than the red one.","options":["longer","shortest","shorter","longest"],"key":0,"why":"15 cm is more than 10 cm. Compare the two lengths with longer than."},
  {"type":"C","q":"My sister is ___ than me. (young)","options":["young","younger","the youngest","youngest"],"key":1,"why":"Add -er to young when you compare two people."},
  {"type":"C","q":"The new bridge is ___ than the old one. (wide)","options":["widest","wider","widder","more wide"],"key":1,"why":"Wide already ends in e. Just add -r."},
  {"type":"C","q":"Kim: My toy costs £9. Yours costs £6.~Ali: Yes, my toy is ___ than yours.","options":["more expensive","bigger","cheaper","newer"],"key":2,"why":"£6 is less than £9. The toy costs less, so it is cheaper."},
  {"type":"C","q":"It is ___ to walk here than on the busy road. (safe)","options":["safer","safe","the safest","safest"],"key":0,"why":"Compare two places with safer than. Safe only needs -r."},
  {"type":"C","q":"I got 9 out of 10 today and 6 out of 10 yesterday. My score today is ___.","options":["worse","better","the same","lower"],"key":1,"why":"Nine points is a higher score than six. Good changes to better when we compare two scores."},
  {"type":"C","q":"May: I can’t read the words on the board. They’re too small.~Mr Lee: I’ll write them in ___ letters.","options":["cheaper","smaller","bigger","slower"],"key":2,"why":"May needs to see the words. Bigger letters are easier to read."},
  {"type":"C","q":"A film about space is ___ than a film about cars for me. (interesting)","options":["more interesting","interestinger","the most interesting","most interesting"],"key":0,"why":"Interesting is long. Use more interesting than."},
  {"type":"C","q":"My cold is getting ___. I feel more ill today than I did yesterday.","options":["best","better","worse","worst"],"key":2,"why":"We compare today with yesterday. Feeling more ill means feeling worse."},
  {"type":"C","q":"Dan: I need ten minutes to get to school. You need twenty minutes.~Zoe: So your trip is ___ than mine.","options":["shorter","the shortest","longer","the longest"],"key":0,"why":"Ten minutes is less time than twenty. Use shorter for two trips."},
  {"type":"C","q":"Choose the correct sentence.","options":["My room is biggest than yours.","My room is biger than yours.","My room is more bigger than yours.","My room is bigger than yours."],"key":3,"why":"Double the g in big. Bigger already compares two rooms, so we do not need more."},
  {"type":"C","q":"The yellow train is 30 cm long. The green train is 45 cm long.~Which sentence is correct?","options":["The trains are the same length.","The yellow train is longer than the green train.","The green train is longer than the yellow train.","The green train is shorter than the yellow train."],"key":2,"why":"45 cm is more than 30 cm. The green train is longer."}
 ],
 [
  {"type":"S","q":"This is the ___ bag in the shop. (cheap)","options":["cheap","cheapest","most cheap","cheaper"],"key":1,"why":"We compare all the bags. Cheap is short, so add -est."},
  {"type":"S","q":"Lily is ___ tallest girl in her class.","options":["a","the","more","than"],"key":1,"why":"Write the before tallest to talk about one girl in the whole class."},
  {"type":"S","q":"This is the ___ ball of the three. (big)","options":["biggest","most big","bigest","bigger"],"key":0,"why":"Double the g in big and add -est."},
  {"type":"S","q":"Tom: We have three boxes. Only the big red one can hold all my toys.~Mum: Use the ___ box, then.","options":["fastest","cheapest","smallest","biggest"],"key":3,"why":"Tom needs space for all his toys. The biggest box has the most room."},
  {"type":"S","q":"This is the ___ game in the box. (easy)","options":["most easy","easyest","easiest","easier"],"key":2,"why":"Change the y in easy to i and add -est."},
  {"type":"S","q":"This is ___ garden in our street. (large)","options":["larger than","the larger","the most large","the largest"],"key":3,"why":"Large ends in e. Add -st and put the before largest."},
  {"type":"S","q":"Zoe: Which of these three roads should we take?~Dad: This one has no traffic. The other two are dangerous.~Zoe: Let’s take the ___ road.","options":["safest","longest","widest","busiest"],"key":0,"why":"The other roads are dangerous. Safe ends in e, so add -st."},
  {"type":"S","q":"This is the ___ day of the year! (good)","options":["most good","good","best","better"],"key":2,"why":"Good changes to better for two and best for a group."},
  {"type":"S","q":"The cat is 2 years old. The dog is 5. The rabbit is 1.~Which animal is the youngest?","options":["The cat","They are all the same age.","The dog","The rabbit"],"key":3,"why":"The rabbit is only one year old. It is the youngest of the three."},
  {"type":"S","q":"This is the ___ picture in the book. (colourful)","options":["colourfullest","most colourful","more colourful","colourful"],"key":1,"why":"Use the most with a long adjective. The is already in the sentence."},
  {"type":"S","q":"Our class made five towers. Mine is ___ one. (tall)","options":["the tallest","tallest than","taller than","the taller"],"key":0,"why":"One tower stands above all the others. Use the tallest."},
  {"type":"S","q":"Eva: Do you like our three cakes?~Leo: Yes! The lemon cake tastes better than both the others.~Eva: So it’s the ___ one!","options":["worse","better","best","worst"],"key":2,"why":"The lemon cake wins against both other cakes. Better becomes the best."},
  {"type":"S","q":"It was the ___ day of the summer. (hot)","options":["hottest","hotest","hotter","most hot"],"key":0,"why":"Double the final t before -est. The summer has many days."},
  {"type":"S","q":"This is the ___ street in town. (busy)","options":["busiest","more busy","busier","busyest"],"key":0,"why":"Busy ends in a consonant and y. Change y to i and add -est."},
  {"type":"S","q":"Ben: I want a bag that weighs very little.~Dad: The red bag weighs 2 kg. The green one weighs 3 kg and the blue one weighs 5 kg.~Ben: I’ll take the ___ one.","options":["darkest","lightest","largest","heaviest"],"key":1,"why":"2 kg is the lowest weight. The red bag is the lightest."},
  {"type":"S","q":"Our team got 2, 4 and 8 points. Our ___ score was 2 points. (bad)","options":["worse","bad","worst","most bad"],"key":2,"why":"Two points is the lowest score. Use worst for the lowest score of all three."},
  {"type":"S","q":"Which sentence is correct?","options":["It is most colourful kite here.","It is the more colourful kite here.","It is the most colourful kite here.","It is the most colourfulest kite here."],"key":2,"why":"Use the most before colourful. Do not add -est too."},
  {"type":"S","q":"Leo: This robot costs £50. All the other toys cost less.~Mia: So the robot is ___ toy in the shop.","options":["the cheapest","the heaviest","the smallest","the most expensive"],"key":3,"why":"The robot costs more than every other toy. Use the most before expensive."},
  {"type":"S","q":"The first exercise was easy. The last one was ___ of all. (easy)","options":["most easy","the easiest","easier","the easier"],"key":1,"why":"Of all tells us to use the easiest. Change y to i before -est."},
  {"type":"S","q":"More points are better. Our team got 7 points, 12 points and 9 points in three games.~Which was our worst score?","options":["12 points","9 points","All three scores were the same.","7 points"],"key":3,"why":"In this game, a lower score is worse. Seven is the lowest score."}
 ],
 [
  {"type":"C","q":"A toy car costs £5. A toy train costs £9. The train is ___ the car.","options":["the most expensive","expensive than","more expensive than","cheaper than"],"key":2,"why":"The train costs £4 more. Use more expensive than to compare two prices."},
  {"type":"S","q":"All the boxes are big, but this one is ___ of all.","options":["the bigest","more big","the bigger","the biggest"],"key":3,"why":"Compare this box with all the others. Double g and add -est."},
  {"type":"C","q":"Which sentence has the same meaning as “The red bag is lighter than the blue bag”?","options":["The blue bag is heavier than the red bag.","The red bag is heavier than the blue bag.","The bags weigh the same.","The blue bag is lighter than the red bag."],"key":0,"why":"Switch the bags and use the opposite adjective. Light and heavy are opposites."},
  {"type":"S","q":"Tom: Which ticket is the cheapest?~Mia: The bus costs £5, the train costs £8 and the boat costs £6.~Which ticket should Tom buy to spend the least money?","options":["A train ticket","All three cost the same.","A bus ticket","A boat ticket"],"key":2,"why":"£5 is the lowest price. The bus ticket is the cheapest."},
  {"type":"C","q":"My first drawing was good. My second drawing won a prize. It was even ___. (good)","options":["better","gooder","the best","best"],"key":0,"why":"Use better to compare the second drawing with the first. Even makes the comparison stronger."},
  {"type":"S","q":"There are five puzzles in this book. I can do the last one in a minute. It is ___ of all. (easy)","options":["more easy","the easyest","easier","the easiest"],"key":3,"why":"Compare one puzzle with all five. Change y to i and add -est."},
  {"type":"S","q":"Mum: Which cake do you like best?~Ali: I like lemon more than apple, but I like chocolate even more!~Which cake does Ali like best?","options":["The lemon cake","The apple cake","The chocolate cake","He likes them all the same."],"key":2,"why":"Ali likes chocolate more than both other cakes. He likes it the best."},
  {"type":"C","q":"We need a ___ table than this one. Six children must sit at it. (large)","options":["more larger","largger","largest","larger"],"key":3,"why":"Large ends in e. Add only -r. The word than shows a comparison."},
  {"type":"C","q":"A jacket costs £18. A hat costs £7. Choose the correct sentence.","options":["The jacket is cheaper than the hat.","The hat is cheaper than the jacket.","The hat is more expensive than the jacket.","The hat is cheapest than the jacket."],"key":1,"why":"The hat costs less. Use cheaper than to compare its price with the jacket’s price."},
  {"type":"S","q":"Of all the stories in this book, the last one is ___. (interesting)","options":["the most interesting","more interesting","the more interesting","most interesting than"],"key":0,"why":"Choose one story from the whole book. Use the most with interesting."},
  {"type":"C","q":"Lucy: My little brother can’t reach the shelf.~Dad: I can move it closer to the floor.~Lucy: Great! He needs a ___ shelf.","options":["wider","higher","longer","lower"],"key":3,"why":"Closer to the floor means lower. A wider shelf may still be too high."},
  {"type":"S","q":"Choose the correct sentence about the bank.","options":["The bank is the safer place in town.","The bank is the safest place in town.","The bank is the safest than the shop.","The bank is the safeest place in town."],"key":1,"why":"Safe ends in e. Add -st to make safest. Put the before it."},
  {"type":"C","q":"My school bag is heavy, but yours weighs two kilos more. Yours is ___ mine.","options":["heavyer than","heavier than","the heaviest","lighter than"],"key":1,"why":"Your bag weighs more. Change the y in heavy to i and add -er, then use than."},
  {"type":"S","q":"Zoe: My tower is taller than Jack’s.~Jack: Yes, but Ella’s tower is taller than yours!~Whose tower is the tallest?","options":["Jack’s","Zoe’s","Ella’s","All three towers are the same height."],"key":2,"why":"Zoe’s tower is taller than Jack’s. Ella’s is taller than Zoe’s, so Ella’s is the tallest."},
  {"type":"S","q":"We played three games. We lost the first one 8–0 and won the other two. The first game was the ___ of the three.","options":["worst","better","best","worse"],"key":0,"why":"The first game was the only one we lost. Bad changes to worse and then worst."},
  {"type":"C","q":"Today it is 20°C. Yesterday it was 25°C. Yesterday was ___ today.","options":["colder than","hotter than","hoter than","the hottest"],"key":1,"why":"25°C is hotter than 20°C. Double the t before -er."},
  {"type":"C","q":"Ben: This rope is two metres long. It doesn’t reach the tree.~Sue: Try this three-metre rope.~Ben: Thanks! I need a ___ one.","options":["longer","heavier","thicker","shorter"],"key":0,"why":"The rope must reach the tree. Three metres is longer than two metres."},
  {"type":"S","q":"A red bike costs £60. A blue bike costs £45. A green bike costs £55.~Which sentence is true?","options":["The green bike is the most expensive.","The green bike is the cheapest.","The blue bike is the most expensive.","The red bike is the most expensive."],"key":3,"why":"£60 is the highest price. The red bike is the most expensive of the three."},
  {"type":"S","q":"Which sentence uses the correct form of busy?","options":["Saturday is the busyest day of the week.","Saturday is the busiest day of the week.","Saturday is the most busiest day of the week.","Saturday is the busier day of the week."],"key":1,"why":"Compare Saturday with all seven days. Use the busiest, without most."},
  {"type":"C","q":"One path is 50 metres long. The other is 80 metres long.~How can you describe the 50-metre path?","options":["It is 30 metres longer than the other path.","It is as long as the other path.","It is 30 metres shorter than the other path.","It is 50 metres shorter than the other path."],"key":2,"why":"80 minus 50 is 30. The 50-metre path is shorter by 30 metres."}
 ]
];
const titles=['Comparative','Superlative','Mixed'];
const blurbs=['Compare two people or things.','Compare one person or thing with a group.','Choose between comparative and superlative forms.'];
const letters='ABCD';
const attempts=titles.map(()=>({pos:0,picks:[],finished:false,review:false}));
let currentSet=0;
function countDone(s){return s.picks.filter(p=>p!==undefined).length}
function total(s,i){return s.picks.reduce((n,p,k)=>n+Number(p===banks[i][k].key),0)}
function promptHTML(q){
 return q.split('~').map(line=>{
  const speech=/^([A-Za-z ]{2,12}): /.test(line);
  const text=line.replace(/^([A-Za-z ]{2,12}): /,'<strong>$1:</strong> ').replace('___','<span class="mcGap" aria-label="blank"></span>');
  return '<p'+(speech?' class="speech"':'')+'>'+text+'</p>';
 }).join('')
}
function showSets(){
 document.title='Multiple Choice · Unit 4';
 $('cardsMC').innerHTML=titles.map((name,i)=>{
  const s=attempts[i],done=countDone(s);
  return '<a class="setcard" href="#set-'+(i+1)+'"><span class="symbol">'+['⚖️','🏆','🔀'][i]+'</span><span class="label">Set '+(i+1)+'</span><h3>'+name+'</h3><p>'+blurbs[i]+'</p><small>'+(s.finished&&done===20?total(s,i)+' / 20 correct':done||s.pos||s.finished?done+' / 20 answered':'20 questions')+'</small><b>'+(s.finished?'See results':done||s.pos?'Continue':'Start')+' →</b></a>';
 }).join('');
}
function feedback(q,p){
 const good=q.key===p;
 return '<div role="status" class="mcBox '+(good?'good':'')+'"><strong>'+(good?'✓ Well done! ':'Not quite. Correct answer: ')+letters[q.key]+'. '+q.options[q.key]+'</strong><p>'+q.why+'</p></div>';
}
function summary(s,items){
 const score=total(s,currentSet),misses=items.map((q,i)=>i).filter(i=>s.picks[i]!==undefined&&s.picks[i]!==items[i].key);
 const blanks=items.map((_,i)=>i).filter(i=>s.picks[i]===undefined);
 const skipped=blanks.length?'<div class="mcBox"><strong>Skipped questions ('+blanks.length+')</strong><p>Choose a number to answer that question.</p><div class="mcActions">'+blanks.map(i=>'<button data-mc="jump" data-index="'+i+'" aria-label="Question '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div></div>':'';
 return '<h2>'+titles[currentSet]+' · '+score+' / 20</h2><p>'+(blanks.length?score+' correct · '+misses.length+' incorrect · '+blanks.length+' skipped':score===20?'Excellent! You got every question right.':'You finished the set! Check the answers you missed.')+'</p>'+skipped+
 '<div class="mcActions"><a href="#sets">← 🎯 All sets</a>'+(misses.length?'<button data-mc="review" aria-expanded="'+s.review+'">'+(s.review?'Hide review':'Review mistakes ('+misses.length+')')+'</button>':'')+'<button class="go" data-mc="restart">Try again ↻</button></div>'+
 (s.review?'<div class="mcReview">'+misses.map(i=>{
  const q=items[i];
  return '<article><b>Question '+(i+1)+'</b>'+promptHTML(q.q)+'<p class="miss">Your answer: '+q.options[s.picks[i]]+'</p><strong>Correct answer: '+q.options[q.key]+'</strong><p>'+q.why+'</p></article>';
 }).join('')+'</div>':'');
}
function showQuestion(){
 const s=attempts[currentSet],items=banks[currentSet],q=items[s.pos],p=s.picks[s.pos],done=p!==undefined;
 document.title=titles[currentSet]+' · Multiple Choice';
 if(s.finished){$('mcBody').innerHTML=summary(s,items);return}
 $('mcBody').innerHTML='<div class="row"><span class="symbol">'+['⚖️','🏆','🔀'][currentSet]+'</span><span class="label">Set '+(currentSet+1)+' · '+titles[currentSet]+'</span><b>Question '+(s.pos+1)+' / '+items.length+'</b></div>'+
 '<div class="mcBar"><span style="width:'+(100*(s.pos+1)/items.length)+'%"></span></div>'+
 '<div class="mcPrompt">'+promptHTML(q.q)+'</div><div class="mcAnswers">'+q.options.map((v,i)=>{
  const good=done&&q.key===i,bad=done&&!good&&p===i;
  return '<button class="mcOption '+(good?'good':bad?'bad':'')+'" data-pick="'+i+'" '+(done?'disabled':'')+'><b>'+letters[i]+'</b><span>'+v+'</span>'+(good?'<i>✓</i>':bad?'<i>✕</i>':'')+'</button>';
 }).join('')+'</div>'+(done?feedback(q,p):'')+
 '<div class="mcActions"><button data-mc="prev" '+(!s.pos?'disabled':'')+'>← Back</button>'+(s.returning&&s.pos<items.length-1?'<button data-mc="results">See results</button>':'')+'<button class="go" data-mc="next">'+(s.pos===items.length-1?'See results':'Next →')+'</button></div>';
}
function mcRoute(hash){
 const match=/^set-([123])$/.exec(hash);
 $('sets').hidden=hash!=='sets';$('quiz').hidden=!match;
 if(hash!=='sets'&&!match)return false;
 $('menu').hidden=true;$('learn').hidden=true;
 document.body.classList.remove('super');
 $('home').href=match?'#sets':'#menu';
 $('home').textContent=match?'← 🎯 All sets':'← 🌟 Activities';
 if(match){currentSet=Number(match[1])-1;showQuestion()}else showSets();
 window.scrollTo(0,0);return true;
}
$('quiz').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const s=attempts[currentSet],action=b.dataset.mc;
 if(b.dataset.pick!==undefined&&!s.finished&&s.picks[s.pos]===undefined){
  s.picks[s.pos]=Number(b.dataset.pick);showQuestion();
  $('mcBody').querySelector('.go').focus({preventScroll:true});
  $('mcBody').querySelector('.mcBox').scrollIntoView({block:'nearest'});return;
 }
 if(action==='prev'&&s.pos>0)s.pos--;
 else if(action==='jump'){
  s.pos=Number(b.dataset.index);s.finished=false;s.review=false;s.returning=true;
 }else if(action==='results')s.finished=true;
 else if(action==='next'){
  if(s.pos===banks[currentSet].length-1)s.finished=true;else s.pos++;
 }else if(action==='review')s.review=!s.review;
 else if(action==='restart'&&s.finished)attempts[currentSet]={pos:0,picks:[],finished:false,review:false};
 else return;
 showQuestion();$('mcBody').focus({preventScroll:true});window.scrollTo(0,0);
});
$('mcSize').onclick=()=>{$('size').click();syncSize()};
function syncSize(){
 $('mcSize').textContent=$('size').textContent;
 $('mcSize').setAttribute('aria-pressed',$('size').getAttribute('aria-pressed'));
}
$('size').addEventListener('click',syncSize);
$('mcFull').hidden=!document.fullscreenEnabled;
$('mcFull').onclick=()=>$('full').click();
document.addEventListener('fullscreenchange',()=>{$('mcFull').textContent=$('full').textContent});

