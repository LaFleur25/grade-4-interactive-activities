// Shared vector pieces. Each challenge uses the same artwork at every screen size.
const Art=(()=>{
  const ink='#203854',gold='#ffcb46',pink='#ff8582',blue='#72c5fa',mint='#63d5b1',purple='#b39af7',paper='#fffdf8';
  const svg=(body,box='0 0 120 120')=>`<svg aria-hidden="true" focusable="false" viewBox="${box}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
  const path=(d,f='none',args='')=>`<path d="${d}" fill="${f}" ${args}/>`;
  const dot=(x,y,r,c,args='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${args}/>`;
  const rect=(x,y,w,h,r,c,args='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${args}/>`;
  const group=(t,body)=>`<g transform="${t}">${body}</g>`;
  const lite='stroke="none"';
  const shadow=(y=109)=>`<ellipse cx="60" cy="${y}" rx="42" ry="6" fill="#203854" opacity=".13" stroke="none"/>`;
  const sparkle=(x,y,s,c=gold)=>group(`translate(${x} ${y}) scale(${s})`,path('M0 -12 Q1 -1 11 0 Q1 1 0 12 Q-1 1 -11 0 Q-1 -1 0 -12',c,'stroke-width="1.8"'));
  const star=(x,y,s=1,c=gold)=>group(`translate(${x} ${y}) scale(${s})`,path('M0 -16 L5 -6 16 -4 8 4 10 15 0 10 -10 15 -8 4 -16 -4 -5 -6Z',c,'stroke-width="2.1"'));
  function robot(c,i=0,wave=false){
    const antenna=[
      path('M60 25V14')+dot(60,10,6,pink),
      path('M43 25 33 12 M77 25 87 12')+dot(33,10,5,gold)+dot(87,10,5,gold),
      rect(46,10,28,17,8,gold)+path('M53 15H62',paper,'stroke="white"')
    ][i];
    const eyes=i===2?dot(60,45,10,paper,lite)+dot(60,45,5,ink,lite):dot(45,43,4.6,paper,lite)+(wave?path('M70 45 Q74 36 79 45','none','stroke="white"'):dot(75,43,4.6,paper,lite));
    return antenna+
      rect(14,36,92,20,7,c)+rect(37,86,15,20,4,paper)+rect(68,86,15,20,4,paper)+
      rect(30,99,24,10,5,c)+rect(66,99,24,10,5,c)+
      path('M43 71 Q23 70 23 86','none','stroke-width="9"')+dot(22,88,7,c)+
      (wave?path('M82 73 Q105 81 105 60','none','stroke-width="9"')+dot(106,58,8,c):
        path('M77 71 Q97 70 97 86','none','stroke-width="9"')+dot(98,88,7,c))+
      rect(34,60,52,34,12,c)+rect(42,70,36,16,5,paper)+
      dot(51,78,3,pink,lite)+path('M60 78H71')+
      rect(21,21,78,45,i===1?21:14,c)+rect(29,29,62,30,13,ink)+
      eyes+path('M55 49Q60 55 65 49','none','stroke="white" stroke-width="2.6"')+
      path('M36 25H53','none','stroke="white" stroke-width="2.5"');
  }
  function hero(){
    return svg(
      path('M38 158Q-9 114 27 76Q54 48 105 66Q134 -16 213 24Q228 36 242 54Q326 24 344 84Q387 110 342 158Z','#b9dbff',lite)+
      path('M12 159H360 M26 167H70 M297 168H339','none','stroke="#96b7e2" stroke-width="2"')+
      sparkle(55,40,1.1)+sparkle(331,43,1.15)+star(277,19,.75)+sparkle(128,23,.7,paper)+
      group('translate(15 63) scale(.86)',robot(mint,1))+
      group('translate(222 39) scale(1.08)',robot(pink,2))+
      group('translate(102 6) scale(1.38)',robot(gold,0,true))+
      path('M250 66 258 58M257 76 269 74','none','stroke="#426394" stroke-width="3"')+
      sparkle(18,119,.72,paper)+sparkle(355,125,.89,gold),
      '0 0 375 180');
  }
  const wheelColours=[gold,blue,pink,mint,purple,'#ffad76'];
  function wheel(){
    let art=dot(60,60,54,ink);
    wheelColours.forEach((c,i)=>{art+=group(`rotate(${i*60} 60 60)`,path('M60 60 L35 16.7 A50 50 0 0 1 85 16.7Z',c,'stroke-width="1.6"')+dot(60,18,2.4,paper,lite))});
    return art+dot(60,60,14,paper)+star(60,60,.56);
  }
  function badge(i){
    return svg([
      ()=>group('rotate(-12 60 60)',rect(65,65,18,55,7,pink,'transform="rotate(-42 74 65)"')+dot(49,48,35,blue)+dot(49,48,27,'#def5ff')+path('M31 43 Q34 32 45 30','none','stroke="white" stroke-width="6"')+star(50,49,.97))+sparkle(93,24,.9),
      ()=>path('M22 40H97L105 106H15Z',pink)+path('M40 49V31A19 19 0 0 1 78 31V49','none','stroke-width="6"')+path('M22 96H98','none','stroke="#da5a65" stroke-width="5"')+star(59,72,1.1)+sparkle(101,24,.77),
      ()=>rect(39,15,42,30,9,blue)+rect(13,31,94,74,15,paper)+path('M13 52H107')+rect(22,44,12,17,3,gold)+rect(86,44,12,17,3,gold)+path('M53 60H67V71H78V85H67V96H53V85H42V71H53Z',pink),
      ()=>path('M14 53Q10 14 48 14H70Q94 14 94 39Q94 65 64 65H44L22 80L25 61Z',paper)+path('M36 40H73M63 31L73 40L63 49')+path('M44 54H86Q111 54 111 77Q111 91 99 94L103 110L81 98H55Q35 98 35 76Q35 61 44 54Z',blue)+path('M89 76H56L65 66M56 76L66 85'),
      ()=>group('rotate(-8 60 60)',rect(11,18,98,88,7,paper)+rect(19,26,82,61,3,blue)+dot(78,43,10,gold)+path('M19 76L46 43L70 71L82 57L101 78V87H19Z',mint)+path('M41 96H79'))+sparkle(102,20,.85),
      ()=>wheel()+path('M48 2H72L60 23Z',paper)
    ][i]());
  }
  function cat(c,i) {
    return path('M80 93Q118 97 102 59','none','stroke-width="13"')+
      path('M80 93Q118 97 102 59','none',`stroke="${c}" stroke-width="6"`)+
      rect(31,53,57,52,19,c)+rect(33,92,22,14,7,paper)+rect(61,92,22,14,7,paper)+
      path('M18 42L16 10L40 25Q58 18 76 25L99 10L98 43Q108 79 58 79Q6 78 18 42Z',c)+
      path('M23 23L34 30L23 34ZM92 23L81 30L92 34Z',pink,lite)+
      dot(39,47,4,ink)+dot(76,47,4,ink)+dot(58,55,3,pink)+
      path('M58 58Q53 66 48 59M58 58Q63 66 68 59M26 57L10 54M26 62L10 65M88 57L105 54M88 62L105 65')+
      (i===1?path('M49 25L51 32M59 23V32M69 25L67 32'):dot(32,61,4,pink,lite));
  }
  function monster(c,i){
    let eyes='';
    for(let j=0;j<=i;j++){const x=60+(j-i/2)*23;eyes+=dot(x,47,i===0?15:11,paper)+dot(x,48,4,ink)}
    return path('M39 39Q12 33 21 9L46 26M81 39Q108 33 99 9L74 26',gold)+
    rect(31,86,22,22,8,c)+rect(68,86,22,22,8,c)+rect(10,54,100,22,9,c)+rect(18,19,84,79,[30,22,40][i],c)+eyes+
    path('M40 68Q60 75 80 68Q60 99 40 68Z',ink)+path('M49 70L55 79L60 72Z',paper,lite);
  }
  function bag(c,i){
    return rect(46,9,28,21,7,paper)+rect(12,63,96,37,9,c)+rect(23,22,74,85,22,c)+
    path('M36 44Q60 30 84 44')+rect(32,61,56,35,10,paper)+path('M33 72H86M77 72V79')+
    [star(60,50,.46),dot(60,50,6,gold),path('M53 44H67V55H53Z',mint)][i];
  }
  function toyCar(c){
    return path('M9 83V61Q9 52 27 52L38 32Q43 26 52 26H74Q83 26 94 52Q112 52 112 67V83Z',c)+
      path('M36 51L46 34H73L85 51Z',paper)+path('M60 35V51M65 59H74')+dot(104,65,4,gold)+
      [31,89].map(x=>dot(x,85,14,ink)+dot(x,85,8,paper)).join('');
  }
  function kite(c){
    return path('M60 75Q89 81 67 96Q57 103 75 111')+path('M60 6L100 36L60 85L20 36Z',c)+
      path('M60 6V85M20 36H100')+path('M60 6L100 36H60Z',gold)+path('M20 36H60V85Z',paper)+
      path('M59 89L84 99L81 86L60 99Z',pink);
  }
  function boat(c){
    return path('M60 13V78M60 15L80 20L60 26Z',pink)+path('M54 20L15 69H54Z',c)+path('M67 31L96 69H67Z',paper)+
    path('M7 77H113L94 99H25Z',c)+dot(44,87,4,paper)+dot(60,87,4,paper)+dot(76,87,4,paper)+
    path('M5 103Q14 96 23 103T41 103T59 103T77 103T95 103T113 103','none','stroke="#3981b9"');
  }
  function tree(c,i){
    return path('M53 107L56 62H64L67 107Z','#db8b5d')+
    path('M22 46A23 23 0 0 1 38 26A23 23 0 0 1 82 26A25 25 0 0 1 98 48Q111 78 82 78Q60 91 38 78Q8 77 22 46Z',c)+
    path('M60 92V43M60 62L44 49M60 70L81 54')+dot(40,38,5,paper,lite)+dot(70,32,5,paper,lite);
  }
  function tower(c,i){
    return rect(31,25,58,81,4,c)+path('M29 31V16H41V23H53V16H66V23H79V16H91V31Z',c)+
    path('M60 16V3L80 8L60 12Z',pink)+path('M49 106V87A11 11 0 1 1 71 87V106Z',paper)+rect(41,44,11,17,5,paper)+rect(69,44,11,17,5,paper);
  }
  function watch(c){
    return rect(41,6,38,108,10,c)+rect(93,50,9,19,4,c)+dot(60,59,36,c)+dot(60,59,28,paper)+path('M60 39V59L74 68')+dot(60,59,3,pink);
  }
  function ball(c){
    return dot(60,60,47,c)+path('M25 29Q55 68 94 92M23 86Q55 47 86 22M15 53Q60 61 63 107M56 14Q60 55 106 56')+path('M27 45Q31 34 43 28','none','stroke="#fff" stroke-width="6"');
  }
  const draw={robot,cat,monster,bag,car:toyCar,kite,boat,tree,tower,watch,ball};
  const colours=[pink,blue,gold,mint,purple,'#ffa75e'];
  function object(kind,i,scale=1,offset=0){
    return svg(shadow()+group(`translate(${60*(1-scale)} ${109*(1-scale)}) scale(${scale})`,draw[kind](colours[(i+offset)%6],i)));
  }
  return {hero,badge,object,wheel:()=>svg(wheel()),star:()=>svg(star(18,18,.97),'0 0 36 36'),sparkle:()=>svg(sparkle(13,13,1),'0 0 26 26')};
})();
