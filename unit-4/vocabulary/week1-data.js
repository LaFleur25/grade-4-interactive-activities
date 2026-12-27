// SW413 · Definitions and card order from the spelling booklet.
const vocab = [
  {word:'Borrow',meaning:'To use someone’s thing for a short time.',example:'Can I borrow your pen until lunch?'},
  {word:'Lend',meaning:'To let someone use your thing for a short time.',example:'I can lend you my pen until lunch.'},
  {word:'Buy',meaning:'To use money to get something.',example:'I want to buy a new kite.'},
  {word:'Sell',meaning:'To give something to someone for money.',example:'We sell apples at the market.'},
  {word:'Find',meaning:'To get something back after looking for it.',example:'Can you help me find my keys?'},
  {word:'Lose',meaning:'To not know where something is.',example:'I often lose my socks.'},
  {word:'Save',meaning:'To keep money for later.',example:'I save my pocket money for a bike.'},
  {word:'Spend',meaning:'To use money to buy things.',example:'I spend two pounds on lunch.'},
  {word:'Give',meaning:'To give something to another person.',example:'I give Mum a flower on her birthday.'},
  {word:'Receive',meaning:'To get something from another person.',example:'I receive a card from my aunt every year.'}
];
const pictureDescriptions = {
  Borrow:'A boy gets a book from a girl at school.', Lend:'A girl lets a boy use her book.',
  Buy:'A person buys something in a shop.', Sell:'A woman sells fruit.',
  Find:'A girl finds a shell in the sand.', Lose:'A child at a fair cannot see his teddy on the ground.',
  Save:'A boy puts a coin in his piggy bank.', Spend:'A boy uses his money at a sweet shop.',
  Give:'A girl offers her friend a red present.', Receive:'A boy gets a box at his door.'
};
const contexts = [
  {word:'Borrow',q:'I forgot my ruler. Can I ___ yours for a minute? I’ll give it back.'},
  {word:'Lend',q:'You can use my bike for an hour. I can ___ it to you until five.'},
  {word:'Buy',q:'I have enough money to ___ a ticket for the film. It costs £4.'},
  {word:'Sell',q:'We make cakes at school. We ___ them for £2 each.'},
  {word:'Find',q:'My hat is missing. Can you help me ___ it?'},
  {word:'Lose',q:'My keys are safe in this pocket. I don’t want to ___ them again!'},
  {word:'Save',q:'I want a new bike. I ___ £1 every week for it.'},
  {word:'Spend',q:'How much money do you ___ on bus tickets each week?'},
  {word:'Give',q:'This card is for Dad. Please ___ it to him when he gets home.'},
  {word:'Receive',q:'My friends send me cards. I love to ___ them.'}
];
const readings = [
  {word:'Borrow',story:'Lily takes a book home from the library. She gives it back on Monday.',q:'What can Lily do at the library? She can ___ a book.'},
  {word:'Sell',story:'Tom grows tomatoes. People pay him £1 for each bag.',q:'Tom can ___ his tomatoes.'},
  {word:'Find',story:'Sam looks for his red scarf. He sees it behind the sofa.',q:'Sam is happy to ___ his scarf.'},
  {word:'Save',story:'Eva wants a guitar. She puts £2 in a box every Friday.',q:'What does Eva do? She likes to ___ her money.'},
  {word:'Receive',story:'Ben sends Mia a birthday card. It will come to her house on Friday.',q:'On Friday, Mia will ___ the card from Ben.'}
];
const guessWords = vocab.map(item=>item.word);
const clueData = {
  Borrow:['It is your friend’s pencil.','You use it and give it back.','Can I ___ your pencil? It starts with B.'],
  Lend:['It is your pencil.','Your friend uses it and gives it back.','I can ___ you my pencil. It starts with L.'],
  Buy:['You are in a shop.','You pay money and take something home.','I want to ___ a toy. It starts with B.'],
  Sell:['You work in a shop.','People give you money for things.','We ___ fruit for £1 a bag. It starts with S.'],
  Find:['Something is missing.','You look for it and then you see it.','Can you ___ my keys? It starts with F.'],
  Lose:['You had it a minute ago.','Now you don’t know where it is.','Don’t ___ your ticket! It starts with L.'],
  Save:['You have some money.','You keep it for another day.','I ___ up for a bike. It starts with S.'],
  Spend:['You have some money.','You use it to buy things. Now you have less.','I ___ £3 on books. It starts with S.'],
  Give:['You have a present.','You put it in your friend’s hands. It is for your friend.','I ___ her a gift. It starts with G.'],
  Receive:['Your uncle sends you a card.','You get it on your birthday.','I ___ a card from my uncle. It starts with R.']
};
