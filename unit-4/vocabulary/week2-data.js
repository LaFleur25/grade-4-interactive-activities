// SW414 · G4 Flyers Spelling Booklet, pp. 27–28. Main spellings and alternatives follow part A.
// Keep the booklet definitions on the cards. Use short clues in quizzes and games.
const vocab = [
  {"word":"Bakery","meaning":"A place where you buy fresh bread, cookies, and cakes.","example":"We buy bread at the bakery.","hint":"You buy fresh bread and cakes here."},
  {"word":"Bookshop","meaning":"A shop where you buy books to read.","also":"bookstore","example":"I found a book about dragons in the bookshop.","hint":"You buy books here."},
  {"word":"Clothes shop","meaning":"A place where you buy shirts, trousers, dresses, and jackets.","also":"clothing store","example":"I tried on a yellow dress at the clothes shop.","hint":"You buy shirts, dresses and jeans here."},
  {"word":"Department store","meaning":"A very big shop that has many different things like clothes, toys, and home items.","example":"The toys are upstairs in the department store.","hint":"You buy clothes upstairs and toys downstairs in this big shop."},
  {"word":"Pharmacy","meaning":"A place where you buy medicine when you are sick.","also":"drugstore","example":"Dad got my medicine from the pharmacy.","hint":"You buy medicine here when you are ill."},
  {"word":"Electronics shop","meaning":"A shop where you buy TVs, computers, and phones.","also":"electronics store","example":"I saw a new phone at the electronics shop.","hint":"You buy phones, TVs and computers here."},
  {"word":"Grocery shop","meaning":"A place where you buy fresh food, fruits, and vegetables.","also":"grocery store","example":"The grocery shop near my house sells apples.","hint":"This small shop sells fresh fruit and vegetables."},
  {"word":"Pet shop","meaning":"A shop where you buy food and toys for your cat, dog, or bird.","also":"pet store","example":"We bought a ball for our dog at the pet shop.","hint":"You buy food and toys for your pets here."},
  {"word":"Supermarket","meaning":"A big shop where you buy all your food and things for the house in one place.","example":"Mum and I bought milk and eggs at the supermarket.","hint":"This big shop sells food and things for your home, like soap."},
  {"word":"Charity shop","meaning":"A shop where you buy used clothes and old things for a cheap price.","also":"thrift store","example":"I gave my old toys to the charity shop.","hint":"This shop sells old clothes and toys to help people."}
];
const pictureDescriptions = {
  "Bakery": "A baker holds a cake. There is bread behind him.",
  "Bookshop": "A boy reads a book about a dragon.",
  "Clothes shop": "A girl holds a yellow dress in front of a mirror.",
  "Department store": "There are toys and lamps downstairs and clothes upstairs.",
  "Pharmacy": "A woman in a white coat holds a box of medicine.",
  "Electronics shop": "A boy listens to music near phones and TVs.",
  "Grocery shop": "A man puts an apple in a bag. There are lots of vegetables too.",
  "Pet shop": "A girl shows a ball to a dog. There are fish behind her.",
  "Supermarket": "A boy and his mum are shopping for food.",
  "Charity shop": "A woman looks at a jacket near an old radio and a teddy bear."
};
const contexts = [
  {"word":"Bakery","q":"I got this warm bread from the ___."},
  {"word":"Bookshop","q":"I want to buy a comic and a book about space. Let’s go to the ___."},
  {"word":"Clothes shop","q":"These jeans are too small. I need a bigger pair from the ___."},
  {"word":"Department store","q":"At the ___, I bought a toy downstairs and a new coat upstairs."},
  {"word":"Pharmacy","q":"I’m ill. Dad is going to the ___ to buy some medicine."},
  {"word":"Electronics shop","q":"I can see lots of phones and computers in the window of the ___."},
  {"word":"Grocery shop","q":"The small ___ near my house sells apples, carrots and eggs."},
  {"word":"Pet shop","q":"My rabbit needs food and my dog needs a new ball. Let’s go to the ___."},
  {"word":"Supermarket","q":"We buy food for the whole week at the big ___. We get soap there too."},
  {"word":"Charity shop","q":"I took my old toys to the ___. It sells them to help children."}
];
const readings = [
  {"word":"Bakery","story":"Ava walks past a shop. She can smell fresh bread. She goes in and buys a cake.","q":"Which shop does Ava go to?"},
  {"word":"Department store","story":"Leo buys a toy downstairs. His sister buys shoes upstairs. Mum buys a lamp in the same shop.","q":"Where are they shopping?"},
  {"word":"Electronics shop","story":"Mina needs a new mouse. “For your cat?” asks Ben. “No, for my computer!” says Mina.","q":"Which shop should Mina go to?"},
  {"word":"Supermarket","story":"Tom and Dad go to a big shop. They buy food for the week. They also buy soap and shampoo.","q":"Where are Tom and Dad?"},
  {"word":"Charity shop","story":"Ella’s coat is too small. She gives it to a shop. The shop sells it and buys food for hungry dogs.","q":"Which shop does Ella give her coat to?"}
];
const guessWords = vocab.map(item => item.word);
const clueData = {
  "Bakery": ["It smells good here in the morning.","You can buy fresh bread and cakes here.","A baker works here. It starts with B."],
  "Bookshop": ["You can read lots of stories here.","You can buy comics and books here.","The first four letters are B-O-O-K."],
  "Clothes shop": ["You can see yourself in a mirror here.","You can try on jeans and dresses here.","The first word starts with C. The second word is shop."],
  "Department store": ["This is a very big shop.","You can buy toys downstairs and clothes upstairs.","The first word starts with D. The second word is store."],
  "Pharmacy": ["You go here when you are ill.","You can buy medicine here.","It starts with P and ends with Y."],
  "Electronics shop": ["You can buy a new TV here.","You can also buy a phone or a computer.","The first word starts with E. The second word is shop."],
  "Grocery shop": ["This is a small food shop.","There are apples, carrots and tomatoes by the door.","The first word starts with G. The second word is shop."],
  "Pet shop": ["You can buy a bed for a friend with four legs!","You can buy cat food and dog toys here.","The first word starts with P. The second word is shop."],
  "Supermarket": ["It is a very big food shop.","You can buy milk, eggs, fruit and soap here.","It starts with S and ends with market."],
  "Charity shop": ["People give their old toys to this shop.","The shop sells them and uses the money to help others.","The first word starts with C and ends with Y. The second word is shop."]
};
