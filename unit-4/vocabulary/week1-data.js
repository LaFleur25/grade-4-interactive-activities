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
  Buy:'A customer pays for something in a shop.', Sell:'A woman at a fruit stall serves a customer.',
  Find:'A girl spots a shell in the sand.', Lose:'A child at a fair cannot see his teddy on the ground.',
  Save:'A boy puts a coin in his piggy bank.', Spend:'A boy uses his money at a sweet shop.',
  Give:'A girl offers her friend a red present.', Receive:'A boy gets a parcel at his door.'
};
const contexts = [
  {word:'Borrow',q:'I forgot my ruler. Can I ___ yours for a minute? I’ll give it back.'},
  {word:'Lend',q:'You can use my bike for an hour. I can ___ it to you until five.'},
  {word:'Buy',q:'I have enough money to ___ a ticket for the film. It costs £4.'},
  {word:'Sell',q:'We make cakes and ___ them for £2 each at the school fair.'},
  {word:'Find',q:'My hat is missing. Can you help me ___ it?'},
  {word:'Lose',q:'My keys are safe in this pocket. I don’t want to ___ them again!'},
  {word:'Save',q:'I put a pound in my money box every week to ___ up for a skateboard.'},
  {word:'Spend',q:'How much money do you ___ on bus tickets each week?'},
  {word:'Give',q:'This card is for Dad. Please ___ it to him when he gets home.'},
  {word:'Receive',q:'My cousins send me postcards. I love to ___ them in the post.'}
];
const readings = [
  {word:'Borrow',story:'Lily needs a book for the weekend. She takes one home from the library and brings it back on Monday.',q:'Which word means to take the book home for a short time and then return it?'},
  {word:'Sell',story:'Tom grows tomatoes. At the market, people pay him one pound for each bag of tomatoes.',q:'What does Tom do at the market? He can ___ tomatoes there.'},
  {word:'Find',story:'A red scarf is missing. Sam looks in every room. At last, he sees it behind the sofa.',q:'What does Sam finally do? He manages to ___ his scarf.'},
  {word:'Save',story:'Eva wants a guitar. Every Friday she puts her pocket money in a tin. She never takes any money out.',q:'Which word means to keep money for later?'},
  {word:'Receive',story:'Ben sends a birthday card to his cousin Mia. The postman brings it to Mia’s house on Friday.',q:'What does Mia do on Friday? She is the one to ___ the card from Ben.'}
];
const guessWords = vocab.map(item=>item.word);
const clueData = {
  Borrow:['The thing belongs to a friend.','You use it and then take it back.','Can I ___ your pencil? It starts with B.'],
  Lend:['The thing belongs to you.','Your friend uses it and returns it later.','Can you ___ me your ruler? It starts with L.'],
  Buy:['You are a customer.','You pay money and take something home.','I want to ___ a toy. It starts with B.'],
  Sell:['You work in a shop.','Customers pay you for things.','We ___ fruit for £1 a bag. It starts with S.'],
  Find:['Something is missing.','You look for it and finally see it.','Can you ___ my keys? It starts with F.'],
  Lose:['You had it a minute ago.','Now you have no idea where it is.','Don’t ___ your ticket! It starts with L.'],
  Save:['You have some money.','You keep it for another day.','I ___ up for a bike. It starts with S.'],
  Spend:['You have some money.','You use it at a shop and have less money afterwards.','I ___ £3 on books. It starts with S.'],
  Give:['You have a present.','You put it in your friend’s hands. It belongs to your friend now.','I ___ her a gift. It starts with G.'],
  Receive:['Someone sends a parcel.','It comes to your house and you get it.','I ___ a parcel from my uncle. It starts with R.']
};
