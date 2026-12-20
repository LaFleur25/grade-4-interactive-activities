// Unit 3 · Short future plans for Grade 4.
window.GOING_TO_JUMBLED = [
  ["Make a positive sentence.","I am going to design a poster next week.",{"time":"next week","tip":"Start with I am, then add going to."}],
  ["Make a positive sentence.","Mia is going to draw a rabbit tomorrow.",{"time":"tomorrow","tip":"Start with Mia is, then add going to."}],
  ["Make a positive sentence.","We are going to make a kite today.",{"time":"today","tip":"Start with We are, then add going to."}],
  ["Make a negative sentence.","Ben is not going to play football tonight.",{"time":"tonight","tip":"Put not after is."}],
  ["Make a question.","Are you going to visit the zoo tomorrow?",{"time":"tomorrow","tip":"Start with Are, then add the person."}],
  ["Make a positive sentence.","They are going to bake a cake on Sunday.",{"time":"on Sunday","tip":"Start with They are, then add going to."}],
  ["Make a negative sentence.","She is not going to wear a dress today.",{"time":"today","tip":"Put not after is."}],
  ["Make a question.","Is Jack going to ride his bike tomorrow?",{"time":"tomorrow","tip":"Start with Is, then add the person."}],
  ["Make a positive sentence.","I am going to read a comic after school.",{"time":"after school","tip":"Start with I am, then add going to."}],
  ["Make a question.","What are you going to paint?",{"tip":"Start with What are."}],
  ["Make a negative sentence.","We are not going to swim today.",{"time":"today","tip":"Put not after are."}],
  ["Make a positive sentence.","Lucy is going to make a mask on Friday.",{"time":"on Friday","tip":"Start with Lucy is, then add going to."}],
  ["Make a question.","Are they going to play tennis after school?",{"time":"after school","tip":"Start with Are, then add the person."}],
  ["Make a positive sentence.","He is going to take a photo of his dog.",{"tip":"Start with He is, then add going to."}],
  ["Make a negative sentence.","I am not going to watch cartoons tonight.",{"time":"tonight","tip":"Put not after am."}],
  ["Make a question.","Where is Sam going to play football?",{"tip":"Start with Where is."}],
  ["Make a positive sentence.","They are going to build a snowman tomorrow.",{"time":"tomorrow","tip":"Start with They are, then add going to."}],
  ["Make a question.","Is Ella going to bring her camera on Monday?",{"time":"on Monday","tip":"Start with Is, then add the person."}],
  ["Make a negative sentence.","We are not going to buy a new game.",{"tip":"Put not after are."}],
  ["Make a question.","When are you going to visit your grandma?",{"tip":"Start with When are."}]
];

// Keep the word bank and answer in sync with the plan on the picture.
window.GOING_TO_PICTURES = [
  {"mode":"negative","image":"singer","subject":"She","source":"She is going to sing a new song.","alt":"A singer holding a microphone.","tip":"Put not after is."},
  {"mode":"question","image":"musician","subject":"He","source":"He is going to play music after school.","alt":"A musician playing the guitar.","time":"after school","tip":"Put is before he."},
  {"mode":"question","image":"photographer","subject":"Lucy","source":"Lucy is going to take a photo of a flower.","alt":"A photographer with a camera near flowers.","tip":"Put is before Lucy."},
  {"mode":"negative","image":"designer","subject":"I","source":"I am going to design a dress today.","alt":"A designer drawing a dress.","time":"today","tip":"Put not after am."},
  {"mode":"question","image":"painter","subject":"Mia","source":"Mia is going to paint a mountain.","alt":"A painter painting a mountain.","tip":"Put is before Mia."},
  {"mode":"negative","image":"author","subject":"She","source":"She is going to write a short story.","alt":"An author writing in a notebook.","tip":"Put not after is."},
  {"mode":"question","image":"dancer","subject":"You","source":"You are going to dance on Saturday.","alt":"A dancer practising in a studio.","time":"on Saturday","tip":"Put are before you."},
  {"mode":"negative","image":"actor","subject":"He","source":"He is going to act in a play.","alt":"An actor on a stage.","tip":"Put not after is."},
  {"mode":"question","image":"animator","subject":"They","source":"They are going to make a cartoon about a rabbit.","alt":"An animator drawing a rabbit on a screen.","tip":"Put are before they."},
  {"mode":"negative","image":"artist","subject":"We","source":"We are going to make a rabbit today.","alt":"An artist making a clay rabbit.","time":"today","tip":"Put not after are."}
].map(detail => {
  const [person, be, ...plan] = detail.source.replace(/\.$/, '').split(' ');
  const question = detail.mode === 'question';
  const subject = /^(He|She|You|We|They|It)$/.test(person) ? person.toLowerCase() : person;
  const answer = question
    ? [be[0].toUpperCase()+be.slice(1), subject, ...plan].join(' ') + '?'
    : [person, be, 'not', ...plan].join(' ') + '.';
  return [question ? 'Make a yes/no question.' : 'Make a negative sentence.', answer, detail];
});
