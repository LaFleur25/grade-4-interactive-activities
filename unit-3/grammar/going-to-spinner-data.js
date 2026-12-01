window.GOING_TO_REVIEW = [
    {tag:'Tomorrow', icon:'☀️', title:'Your plans!', prompt:'What are you going to do tomorrow?', answer:'I am going to play football tomorrow.', example:true},
    {tag:'Complete', icon:'🎨', title:'Fill the gap', prompt:'Jane ___ going to paint a picture.', answer:'Jane is going to paint a picture.'},
    {tag:'Negative', icon:'🚫', title:'Make it negative', prompt:'Tom is going to play the guitar.', answer:'Tom is not going to play the guitar. / Tom isn’t going to play the guitar.'},
    {tag:'Question', icon:'❓', title:'Make a question', prompt:'They are going to visit a museum.', answer:'Are they going to visit a museum?'},
    {tag:'Fix it', icon:'🔍', title:'Find and fix the mistake', prompt:'She are going to dance tonight.', answer:'She is going to dance tonight.'},
    {tag:'Weekend', icon:'🌳', title:'Your weekend!', prompt:'What are you going to do this weekend?', answer:'I am going to visit a museum this weekend.', example:true},
    {tag:'Order', icon:'🧩', title:'Put the words in order', prompt:'going / We / bake / to / are / cookies', answer:'We are going to bake cookies.'},
    {tag:'Say yes', icon:'👍', title:'Give a short answer: YES', prompt:'Are you going to watch a film tonight?', answer:'Yes, I am.'},
    {tag:'Say no', icon:'🙅', title:'Give a short answer: NO', prompt:'Is Tom going to sing in the show?', answer:'No, he isn’t. / No, he is not.'},
    {tag:'Complete', icon:'🛠️', title:'Fill the gap', prompt:'I ___ going to make a model tomorrow.', answer:'I am going to make a model tomorrow.'},
    {tag:'Fix it', icon:'🖌️', title:'Find and fix the mistake', prompt:'He is going to paints a picture.', answer:'He is going to paint a picture.'},
    {tag:'Negative', icon:'🎬', title:'Make it negative', prompt:'We are going to watch a film.', answer:'We are not going to watch a film. / We aren’t going to watch a film.'},
    {tag:'Question', icon:'🎸', title:'Make a question', prompt:'She is going to play the guitar.', answer:'Is she going to play the guitar?'},
    {tag:'Dream job', icon:'🚀', title:'Your future!', prompt:'What are you going to be when you grow up?', answer:'I am going to be an artist when I grow up.', example:true},
    {tag:'Ask a friend', icon:'💬', title:'Ask your friend!', prompt:'Ask a friend a question with “Are you going to…?”', answer:'Are you going to paint a picture tomorrow?', example:true}
  ];

// Original speaking prompts for Grade 4. Personal answers are examples, not fixed answers.
window.GOING_TO_CHAT = [
  {tag:'After school',icon:'🎒',title:'After-school plans',prompt:'What are you going to do after school today?',answer:'I’m going to do my homework and play with my sister.'},
  {tag:'Tomorrow',icon:'☀️',title:'A fresh day',prompt:'What are you going to do tomorrow morning?',answer:'I’m going to have breakfast and pack my school bag.'},
  {tag:'Weekend',icon:'🌳',title:'Weekend fun',prompt:'Where are you going to play this weekend, and who are you going to play with?',answer:'I’m going to play in the park with my friends.'},
  {tag:'Draw',icon:'🎨',title:'Your next picture',prompt:'What are you going to draw next? Tell us about your picture.',answer:'I’m going to draw a castle with a big garden.'},
  {tag:'Read',icon:'📚',title:'Your next book',prompt:'What kind of book are you going to read next: a funny story, an adventure, or something else?',answer:'I’m going to read a funny story about animals.'},
  {tag:'Help',icon:'🏠',title:'A helping hand',prompt:'How are you going to help at home this week?',answer:'I’m going to tidy my room and help set the table.'},
  {tag:'Tonight',icon:'🌙',title:'Before bedtime',prompt:'What are you going to do tonight before bedtime?',answer:'I’m going to brush my teeth and read a book.'},
  {tag:'Friends',icon:'🤝',title:'Make a plan',prompt:'Imagine a friend is going to visit you. What are you going to do together?',answer:'We’re going to play a board game and draw pictures.'},
  {tag:'Job',icon:'🚀',title:'Your future job',prompt:'What are you going to be when you grow up? Why?',answer:'I’m going to be a photographer because I love taking pictures.'},
  {tag:'Picnic',icon:'🧺',title:'Pack for a picnic',prompt:'Imagine a class picnic. What are you going to put in your bag?',answer:'I’m going to put a sandwich, some water and an apple in my bag.'},
  {tag:'Rain',icon:'🌧️',title:'A rainy-day plan',prompt:'Imagine it is going to rain all weekend. What are you going to do indoors?',answer:'I’m going to make a model and watch a film at home.'},
  {tag:'Learn',icon:'💡',title:'Try something new',prompt:'What are you going to learn or practise this week?',answer:'I’m going to practise drawing animals.'},
  {tag:'Birthday',icon:'🎂',title:'A birthday idea',prompt:'Imagine a birthday party for a story character. What games are you going to play?',answer:'We’re going to play musical chairs and a guessing game.'},
  {tag:'School show',icon:'🎭',title:'Join the show',prompt:'Imagine a school show. Are you going to sing, dance, act, or help in another way?',answer:'I’m going to make the posters. I’m not going to dance.'},
  {tag:'Not this time',icon:'🙅',title:'Two different plans',prompt:'Name one thing you are going to do this weekend and one thing you are NOT going to do.',answer:'I’m going to play football, but I’m not going to watch a film.'},
  {tag:'Ask a friend',icon:'💬',title:'Your turn to ask',prompt:'Ask a friend a question about tomorrow with “Are you going to…?” Listen to their answer.',answer:'Are you going to read a book tomorrow? — Yes, I am.'},
  {tag:'Class project',icon:'🛠️',title:'Build together',prompt:'Imagine a class project. What are you going to make, and who is going to help you?',answer:'We’re going to make a model of a castle. My friend is going to help me.'},
  {tag:'Animal story',icon:'🐉',title:'Be an author',prompt:'You are going to write an animal story. Who is going to be in it, and where is it going to happen?',answer:'A dragon and a rabbit are going to be in my story. It’s going to happen in a forest.'},
  {tag:'Free afternoon',icon:'🕓',title:'Choose your afternoon',prompt:'Imagine you have a free afternoon. What are you going to do first, and what are you going to do next?',answer:'First, I’m going to draw a picture. Next, I’m going to play a game.'},
  {tag:'Change a plan',icon:'🔄',title:'A new plan',prompt:'You plan to play outside, but it is raining. What are you going to do instead?',answer:'I’m not going to play outside. I’m going to play a board game indoors.'}
].map(question => ({...question,example:true,followUp:'Tell us one more detail, or ask a friend the same question!'}));
