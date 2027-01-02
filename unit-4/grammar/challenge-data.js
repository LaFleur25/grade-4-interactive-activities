// The answer is stored with the explanation, independent of the on-screen order.
const activities = (() => {
  const games = [
    ['detective','Mystery Detective','Read the clues. Who am I?'],
    ['shop','Shopping Challenge','Find the right item for your money.'],
    ['doctor','Grammar Doctor','Check a sentence and fix it.'],
    ['rewrite','Say It Another Way','Keep the meaning. Change the words.'],
    ['picture','Picture Challenge','Look closely and compare.'],
    ['spin','Mixed Spinner','Spin the wheel for a surprise.']
  ].map(([id,name,info])=>({id,name,info,questions:[]}));

  function scene(kind,names,values,labels,scale=false,offset=0) {
    const sizes=values.map(row=>row[0]);
    return names.map((name,i)=>({
      name,kind,i,offset,scale:scale ? .53+.47*sizes[i]/Math.max(...sizes):1,
      facts:labels.map((fmt,j)=>fmt.replace('#',values[i][j]))
    }));
  }
  function pick(place,cards,prompt,index,hint,why) {
    return {place,cards,prompt,opts:cards.map(c=>c.name),answer:cards[index].name,hint,why};
  }
  function choose(prompt,answer,b,c,hint,why,extra={}) {
    return {prompt,opts:[answer,b,c],answer,hint,why,...extra};
  }
  const detectives = [
    ['Robot friends','robot',['Max','Leo','Sam'],[[120,40],[150,30],[135,50]],['# cm','# kg'],[
      ['I am taller than Max. I am heavier than Leo. Who am I?',2,'Which two robots are taller than 120 cm?', 'Sam is 135 cm tall and weighs 50 kg.'],
      ['I am shorter than Sam. I am not the lightest. Who am I?',0,'Find Sam first. Look for a smaller height.', 'Max is 120 cm tall. Leo is the lightest.'],
      ['I am the tallest robot but I am also the lightest. Who am I?',1,'Look for the biggest height and the smallest weight.', 'Leo is 150 cm tall and weighs only 30 kg.']
    ]],
    ['At the cat café','cat',['Oscar','Lily','Bella'],[[5,4],[2,3],[7,6]],['# years old','# kg'],[
      ['I am younger than Bella but older than Lily. Who am I?',0,'Find the age between 2 and 7.', 'Oscar is five. Two is less than five, and five is less than seven.'],
      ['I am lighter than Oscar. I am also the youngest cat. Who am I?',1,'Which cat weighs less than 4 kg?', 'Lily weighs 3 kg and is only two years old.'],
      ['I am older than Oscar and heavier than Lily. Who am I?',2,'Look for a cat older than five.', 'Bella is seven and weighs 6 kg.']
    ]],
    ['Monster school','monster',['Tom','Emma','Jack'],[[90,9],[110,7],[80,12]],['# cm','# years old'],[
      ['I am the shortest monster but I am the oldest. Who am I?',2,'Look for the smallest number of centimetres.', 'Jack is 80 cm tall and is twelve years old.'],
      ['I am younger than Tom but taller than Jack. Who am I?',1,'Tom is nine. Who is younger?', 'Emma is seven and is 110 cm tall.'],
      ['I am taller than Jack but shorter than Emma. Who am I?',0,'Find a height between 80 and 110 cm.', 'Tom is 90 cm tall.']
    ]],
    ['The robot race','robot',['Alex','Lucy','Henry'],[[100,18],[80,15],[120,21]],['# cm','# seconds'],[
      ['We all ran the same race. I was faster than Alex. Who am I?',1,'A faster runner takes less time.', 'Lucy finished in 15 seconds. Alex took 18 seconds.'],
      ['I am the tallest. I finished last. Who am I?',2,'The last runner took the most time.', 'Henry is 120 cm tall and took 21 seconds.'],
      ['I finished before Henry but after Lucy. Who am I?',0,'Look for the time between 15 and 21 seconds.', 'Alex finished in 18 seconds.']
    ]],
    ['The monster quiz','monster',['Daniel','Sophie','Ryan'],[[75,18],[95,24],[115,20]],['# cm','# points'],[
      ['I got more points than Daniel but fewer than Sophie. Who am I?',2,'Find a score between 18 and 24.', 'Ryan got 20 points.'],
      ['I am shorter than Ryan and I got the fewest points. Who am I?',0,'Find the smallest score.', 'Daniel is 75 cm tall and got 18 points.'],
      ['More points are better. I got the best score, but I am not the tallest. Who am I?',1,'Look for the highest score.', 'Sophie got 24 points. Ryan is taller than Sophie.']
    ]]
  ];
  detectives.forEach(([place,kind,names,values,labels,items],i)=>{
    const cards=scene(kind,names,values,labels,kind!=='cat',i>2?3:0);
    items.forEach(row=>games[0].questions.push(pick(place,cards,...row)));
  });
  const colours=['Red','Blue','Yellow'];
  const shops=[
    ['School bags','bag',[[20,3],[35,2],[15,4]],'# kg',[
      ['I have £25. I need a bag lighter than the yellow one.',0,'First find the two bags you can buy.', 'The red bag costs £20 and weighs 3 kg. The blue one costs too much.'],
      ['I have £40. I want the lightest bag.',1,'Look at the weights. Which number is the smallest?', 'The blue bag weighs only 2 kg.'],
      ['I have £18. I want a bag heavier than the blue one.',2,'The price must be £18 or less.', 'The yellow bag weighs 4 kg and costs only £15.']
    ]],
    ['Toy cars','car',[[18,15],[12,10],[22,20]],'# cm long',[
      ['I can spend £15. I want a car shorter than the yellow one.',1,'Look for a price below £15.', 'The blue car is 10 cm long and costs £12.'],
      ['I have £20. I want a car longer than the blue one.',0,'The blue car is 10 cm long. Which longer car costs £20 or less?', 'The red car is 15 cm long and costs £18.'],
      ['I have £25. I want the longest toy car.',2,'Look for the greatest length in centimetres.', 'The yellow car is 20 cm long and costs £22.']
    ]],
    ['Kites','kite',[[7,60],[14,90],[10,75]],'# cm wide',[
      ['My kite must be wider than 60 cm and cheaper than £14.',2,'The blue kite costs exactly £14. You need a cheaper one.', 'The yellow kite is 75 cm wide and costs £10.'],
      ['I want the cheapest kite. I have £10.',0,'Which price is the lowest?', 'The red kite costs £7.'],
      ['I have £15. I want a kite wider than the yellow kite.',1,'Look for a width over 75 cm.', 'The blue kite is 90 cm wide and costs £14.']
    ]],
    ['Sports balls','ball',[[9,400],[6,300],[12,200]],'# g',[
      ['I want a ball cheaper than the red one.',1,'The red ball costs £9.', 'The blue ball costs £6.'],
      ['I have £12. I want the lightest ball.',2,'Find the smallest weight in grams.', 'The yellow ball weighs 200 g.'],
      ['I can spend £10. I need a ball heavier than the blue one.',0,'Find a ball that weighs more than 300 g.', 'The red ball weighs 400 g and costs £9.']
    ]],
    ['Watches','watch',[[26,60],[18,80],[12,100]],'# g',[
      ['I have £20. I want the lightest watch I can buy.',1,'The red watch costs too much. Compare blue and yellow.', 'The blue watch is lighter than the yellow one and costs £18.'],
      ['I have £30. I want a watch lighter than the blue one.',0,'Which watch weighs less than 80 g?', 'The red watch weighs 60 g and costs £26.'],
      ['I have £20. I want to keep as much money as I can.',2,'Find the cheapest watch.', 'The yellow watch costs £12, so you keep £8.']
    ]]
  ];
  for (const [place,kind,values,unit,items] of shops){
    const cards=scene(kind,colours.map(c=>c+' '+kind),values,['£#',unit]);
    if (kind==='car'||kind==='kite') cards.forEach((c,i)=>c.scale=.5+.5*values[i][1]/Math.max(...values.map(v=>v[1])));
    for(const [q,index,hint,why] of items)games[1].questions.push(pick(place,cards,q,index,hint,why));
  }
  // A bracketed phrase needs a replacement. Sentences without brackets are already correct.
  function doctor([line,rule,right,b,c]){
    const part=line.match(/\[([^\]]+)\]/)?.[1];
    const sentence=line.replace(/[\[\]]/g,'');
    const solution=part?line.replace('['+part+']',right):line;
    return {doctor:true,prompt:sentence,line,part,answer:part?right:'Correct',opts:part?[right,b,c]:['Correct'],
      hint:rule,why:solution+' '+rule};
  }
  const clinic=[
    ['My brother is [more taller] than me.','Tall has one syllable. Add -er without more.','taller','tallest','the tallest'],
    ['This is the smallest box in the shop.','We compare one box with all the other boxes.'],
    ['My bag is [heavyer] than yours.','Change the y to i before you add -er.','heavier','heaviest','more heavy'],
    ['David is the fastest runner in our class.','One runner is faster than all the others.'],
    ['The green bike is cheaper [then] the red one.','Look at the word after cheaper.','than','that','the'],
    ['This is [the most biggest] pumpkin here.','Big needs a second g and -est.','the biggest','the bigest','bigger'],
    ['My new shoes are [comfortabler] than my old ones.','Use more with a long word like comfortable.','more comfortable','most comfortable','the most comfortable'],
    ['This puzzle is easier than the first one.','Easy becomes easier when we compare two puzzles.'],
    ['This is the [goodest] day of my life!','Good changes to better and then best.','best','better','most good'],
    ['Our street is [wideer] than yours.','Wide already ends in e. Just add r.','wider','widest','more wider'],
    ['The red kite is [the most colourful] than the blue kite.','We compare two kites. Look for than.','more colourful','most colourful','colourfuller'],
    ['I played three games. The first game was the worst of the three.','Bad changes to worse and then worst.'],
    ['Today is [hoter] than yesterday.','Double the t in hot before adding -er.','hotter','hottest','more hotter'],
    ['That is [tallest] tree in the park.','Use the before tallest.','the tallest','the taller','taller than'],
    ['My new score is [gooder] than my old score.','Good has a special form for comparing two scores.','better','best','the best'],
    ['The pink flower is prettier than the white one.','Pretty ends in y. Change y to i and add -er.'],
    ['Of all the stories, this one is [the funnyest].','Change the y in funny to i before -est.','the funniest','the funnier','funniest than'],
    ['This book is more interesting than that one.','Use more with interesting to compare two books.'],
    ['The river is [longest] than the road.','Than tells us we are comparing two things.','longer','the longest','more longer'],
    ['This is the [most cheap] toy in the shop.','Cheap is a short word. Add -est.','cheapest','cheap','cheaper']
  ];
  games[2].questions=clinic.map(doctor);

  function rewrite([context,prompt,answer,b,c,hint]){
    return choose(prompt,answer,b,c,hint,prompt.replace('___',answer),{context});
  }
  games[3].questions=[
    ['The elephant is heavier than the horse.','The horse is ___ the elephant.','lighter than','heavier than','the lightest','Swap the animals. Think of the opposite of heavy.'],
    ['My ruler is shorter than yours.','Your ruler is ___ mine.','longer than','shorter than','the longest','Which ruler has more centimetres?'],
    ['The red ball is bigger than the blue ball.','The blue ball is ___ the red ball.','smaller than','bigger than','the smallest','Think of the opposite of big.'],
    ['My grandpa is older than my grandma.','My grandma is ___ my grandpa.','younger than','older than','the youngest','The first person is older. What about the second?'],
    ['A bike is cheaper than a car.','A car is ___ a bike.','more expensive than','cheaper than','the most expensive','Which one costs more?'],
    ['The train is faster than the bus.','The bus is ___ the train.','slower than','faster than','the slowest','The bus needs more time for the same trip.'],
    ['The blue tower is taller than the green tower.','The green tower is ___ the blue tower.','shorter than','taller than','the tallest','Think about the tower that is not as tall.'],
    ['Wednesday was colder than Thursday.','Thursday was ___ Wednesday.','warmer than','colder than','the warmest','Which day had a higher temperature?'],
    ['The first test was easier than the second test.','The second test was ___ the first test.','harder than','easier than','the hardest','Think of the opposite of easy.'],
    ['My score is better than yours.','Your score is ___ mine.','worse than','better than','the worst','Use the opposite of better for two scores.'],
    ['Every other tree in the park is shorter than this tree.','This tree is ___ in the park.','the tallest','the shortest','taller than','No other tree is taller.'],
    ['All the other toys in the shop cost more than this kite.','This kite is ___ toy in the shop.','the cheapest','the most expensive','cheaper than','Which toy costs the least?'],
    ['No other street in town is as busy as Park Street.','Park Street is ___ street in town.','the busiest','busier than','the quietest','Think about all the streets. Change y to i.'],
    ['Leo is taller than Mia. Mia is taller than Sam.','Sam is ___ of the three.','the shortest','the tallest','shorter than','Put them in order from tall to short.'],
    ['The red box is heavier than the blue one. The green box is heavier than the red one.','The green box is ___ of all.','the heaviest','the lightest','heavier than','Compare the green box with both other boxes.'],
    ['The yellow car is the fastest of the three.','The yellow car is ___ the other two cars.','faster than','slower than','the fastest','The yellow car wins against each of the others.'],
    ['Of the three bags, the blue one is the lightest.','The other two bags are ___ the blue one.','heavier than','lighter than','the heaviest','If the blue bag weighs the least, the others weigh more.'],
    ['No one else in my family is as young as my sister.','My sister is ___ person in my family.','the youngest','the oldest','younger than','We are talking about the whole family.'],
    ['David got the best score in the class. No one had the same score.','David’s score was ___ everyone else’s score.','better than','worse than','the best','Use the form of good that goes with than.'],
    ['My bag costs £9. Your bag costs £12. Her bag costs £15.','Her bag is ___ of the three.','the most expensive','the cheapest','more expensive than','Look for the highest price.']
  ].map(rewrite);

  // Four tasks per picture. Left-to-right order is stable while children use the scene.
  const scenes=[
    ['In the park','tree',['Oak','Pine','Elm'],[6,9,4],'# m tall','taller','shorter','tallest','shortest',true],
    ['At the harbour','boat',['Wave','Star','Pearl'],[12,5,8],'# m long','longer','shorter','longest','shortest',true],
    ['At the cat café','cat',['Ruby','Alice','Charlie'],[4,8,10],'years','older','younger','oldest','youngest',false],
    ['At the castle','tower',['West','East','North'],[20,12,16],'# m tall','taller','shorter','tallest','shortest',true],
    ['At the toy shop','car',['Car A','Car B','Car C'],[6,14,9],'£#','more expensive','cheaper','most expensive','cheapest',false]
  ];
  scenes.forEach(([place,kind,names,values,fmt,up,down,high,low,scale],i)=>{
    const cards=scene(kind,names,values.map(v=>[v]),[fmt==='years'?'# years old':fmt],scale);
    const [a,b,c]=[0,1,2].sort((x,y)=>values[x]-values[y]);
    const [A,B,C]=[a,b,c].map(n=>names[n]);
    const tip=`Compare ${cards[a].facts[0]}, ${cards[b].facts[0]} and ${cards[c].facts[0]}.`;
    const title=['Tree heights','Boat lengths','Cat ages','Tower heights','Toy prices'][i];
    const image={place,cards,illustration:true};
    const questions=[
      pick(place,cards,`Which one is the ${i%2?low:high}?`,i%2?a:c,tip,`${i%2?A:C} is the ${i%2?low:high}.`),
      pick(place,cards,`Which one is ${up} than ${A} but ${down} than ${C}?`,b,'Find the number in the middle.',`${B} is ${up} than ${A} and ${down} than ${C}.`),
      choose(`${i%2?C:A} is ___ than ${B}.`,i%2?up:down,i%2?down:up,'the '+(i%2?high:low),tip,`${i%2?C:A} is ${i%2?up:down} than ${B}.`,image),
      choose('Which sentence is true?',`${i%2?C:A} is the ${i%2?high:low}.`,`${B} is the ${i%2?low:high}.`,`${A} is ${up} than ${C}.`,tip,`${A} is the ${low}. ${C} is the ${high}.`,image)
    ];
    questions.forEach(q=>{q.scene=i;q.sceneName=title;games[4].questions.push(q)});
  });

  // Five original prompts for each of six spinner segments.
  const wheel=games[5].questions;
  function pack(category,list){
    list.forEach(q=>wheel.push({...q,category}));
  }
  pack(0,[
    ['The red string is 10 cm long. The green string is 18 cm long.','The green string is ___ than the red one.','longer','shorter','longest','Compare 18 cm with 10 cm.'],
    ['A bike costs £40. A scooter costs £25.','The scooter is ___ the bike.','cheaper than','more expensive than','the cheapest','Which price is lower?'],
    ['Ava ran the race in 12 seconds. Sarah took 15 seconds.','Ava was ___ Sarah.','faster than','slower than','the fastest','Less time means more speed.'],
    ['My little box weighs 5 kg. My big box weighs 2 kg.','The little box is ___ the big box.','heavier than','lighter than','the heaviest','Look at the weights, not the sizes.'],
    ['It was 8°C on Friday. It was 16°C on Saturday.','Friday was ___ Saturday.','colder than','hotter than','the coldest','Which day had the lower temperature?']
  ].map(rewrite));
  pack(1,[
    ['My house is [more bigger] than yours.','Use just one comparison ending for big.','bigger','biggest','biger'],
    ['This is [the happyest] day of my life.','Change y to i and add -est.','the happiest','the happier','most happy'],
    ['The park is quieter than the playground.','We use quieter than to compare two places.'],
    ['This is the [baddest] film of the three.','Bad has a special form for a group.','worst','worse','badder'],
    ['Jane is younger [that] her sister.','Look at the word after younger.','than','then','the']
  ].map(doctor));
  pack(2,[
    ['The pond is smaller than the lake.','The lake is ___ the pond.','bigger than','smaller than','the biggest','Swap the places. Use the opposite of smaller.'],
    ['No other boy in our class is as tall as Finn.','Finn is ___ boy in our class.','the tallest','the shortest','taller than','Think about all the boys.'],
    ['My coat costs more than your coat.','Your coat is ___ mine.','cheaper than','more expensive than','the cheapest','Your coat costs less.'],
    ['The mouse is lighter than the rabbit.','The rabbit is ___ the mouse.','heavier than','lighter than','the heaviest','Which one weighs more?'],
    ['Dad is younger than Grandpa. I am younger than Dad.','Grandpa is ___ of us all.','the oldest','the youngest','older than','Who was born first?']
  ].map(rewrite));
  pack(3,[
    ['Anna read 7 books. Eva read 4. Joy read 6.','Who read the most books?','Anna','Eva','Joy','Find the biggest number.','Anna read seven books. Seven is more than six or four.'],
    ['Max is nine. Leo is one year older than Max. Lily is eight.','Who is the oldest?','Leo','Max','Lily','How old is Leo?','Leo is ten. He is the oldest.'],
    ['Ali can jump higher than Joe. Mark can jump higher than Ali.','Who can jump the highest?','Mark','Ali','Joe','Compare Mark with Ali first.','Mark jumps higher than both Ali and Joe.'],
    ['I have £8. The bear costs £9, the kite £6 and the ball £4.','What is the most expensive toy I can buy?','The kite','The ball','The bear','First, find the toys that cost £8 or less.','The kite costs more than the ball. The bear costs too much.'],
    ['Oak School used 2 boxes of paper. Hill School used 5 boxes. Park School used 3.','Which school used the least paper?','Oak School','Park School','Hill School','Look for the smallest number.','Oak School used just two boxes.']
  ].map(([context,prompt,a,b,c,hint,why])=>choose(prompt,a,b,c,hint,why,{context})));
  pack(4,[
    ['robot',['Luke','Anna','Noah'],[42,48,38],'# cm tall','Who is shorter than Luke?',2,'Find a height below 42 cm.','Noah is 38 cm tall.'],
    ['bag',['Red','Blue','Yellow'],[5,6,4],'# kg','Which bag is lighter than the blue one but heavier than the yellow one?',0,'Compare the weights.','The red bag weighs 5 kg.'],
    ['kite',['Red','Blue','Yellow'],[9,5,12],'£#','Which kite is the most expensive?',2,'Look for the highest price.','The yellow kite costs £12.'],
    ['monster',['Sam','Grace','James'],[9,5,7],'# years old','Who is the youngest?',1,'Look at the ages.','Grace is five years old.'],
    ['boat',['Joy','Star','Sky'],[11,6,8],'# m long','Which boat is longer than Sky?',0,'Find a length over 8 m.','Joy is 11 metres long.']
  ].map(([kind,names,values,fmt,...row])=>pick('Look and compare',scene(kind,names,values.map(n=>[n]),[fmt],['robot','boat'].includes(kind)),...row)));
  pack(5,[
    ['This is the ___ day of the week. (hot)','hottest','hotter','hotest','Double the t and compare all seven days.','This is the hottest day of the week.'],
    ['The book is ___ than the film. (interesting)','more interesting','most interesting','interestinger','Use more with long adjectives before than.','The book is more interesting than the film.'],
    ['Your picture is ___ than mine. (good)','better','best','gooder','There are two pictures. Good has a special form.','Your picture is better than mine.'],
    ['That was ___ game of all. (exciting)','the most exciting','more exciting','the excitingest','Of all tells us to compare a group.','That was the most exciting game of all.'],
    ['My room is ___ than my brother’s room. (tidy)','tidier','tidyest','tidiest','Change y to i. Look for than.','My room is tidier than my brother’s room.']
  ].map(row=>choose(...row)));
  return games;
})();
