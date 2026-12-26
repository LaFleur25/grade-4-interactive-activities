// SW414 · G4 Flyers Spelling Booklet, pp. 27–28. Main spellings and alternatives follow part A.
const vocab = [
  {"word":"Bakery","meaning":"A place where you buy fresh bread, cookies, and cakes.","example":"The bakery smells of warm bread."},
  {"word":"Bookshop","meaning":"A shop where you buy books to read.","also":"bookstore","example":"I found a book about dragons in the bookshop."},
  {"word":"Clothes shop","meaning":"A place where you buy shirts, trousers, dresses, and jackets.","also":"clothing store","example":"I tried on a yellow dress at the clothes shop."},
  {"word":"Department store","meaning":"A very big shop that has many different things like clothes, toys, and home items.","example":"The toys are upstairs in the department store."},
  {"word":"Pharmacy","meaning":"A place where you buy medicine when you are sick.","also":"drugstore","example":"Dad got my medicine from the pharmacy."},
  {"word":"Electronics shop","meaning":"A shop where you buy TVs, computers, and phones.","also":"electronics store","example":"I tried some headphones at the electronics shop."},
  {"word":"Grocery shop","meaning":"A place where you buy fresh food, fruits, and vegetables.","also":"grocery store","example":"The grocery shop near our house sells fresh apples."},
  {"word":"Pet shop","meaning":"A shop where you buy food and toys for your cat, dog, or bird.","also":"pet store","example":"We bought a ball for our puppy at the pet shop."},
  {"word":"Supermarket","meaning":"A big shop where you buy all your food and things for the house in one place.","example":"I pushed the trolley around the supermarket."},
  {"word":"Charity shop","meaning":"A shop where you buy used clothes and old things for a cheap price.","also":"thrift store","example":"I gave my old toys to the charity shop."}
];
const pictureDescriptions = {
  "Bakery": "A baker holds a strawberry cake beside fresh loaves and croissants.",
  "Bookshop": "A boy looks at a dragon story in a shop full of colourful books.",
  "Clothes shop": "A girl holds up a yellow dress in front of a mirror.",
  "Department store": "An escalator links floors with toys, lamps and clothes.",
  "Pharmacy": "A pharmacist in a white coat holds a box of medicine under a green cross.",
  "Electronics shop": "A boy tries headphones beside laptops, phones and TVs.",
  "Grocery shop": "A man puts an apple in a bag beside boxes of fruit and vegetables.",
  "Pet shop": "A girl shows a ball to a puppy near bags of dog food and a fish tank.",
  "Supermarket": "A family pushes a trolley full of food and cleaning supplies.",
  "Charity shop": "A shopper holds a patched jacket next to a box of donated things."
};
const contexts = [
  {"word":"Bakery","q":"A baker takes warm rolls out of the oven at the ___."},
  {"word":"Bookshop","q":"The ___ only sells books. I bought a funny story there."},
  {"word":"Clothes shop","q":"The ___ sells things to wear. I tried on three pairs of jeans there."},
  {"word":"Department store","q":"The ___ has a toy department upstairs and a furniture department downstairs."},
  {"word":"Pharmacy","q":"The pharmacist at the ___ gave Mum some medicine."},
  {"word":"Electronics shop","q":"The ___ sells phones, laptops and cameras. You can try them all there."},
  {"word":"Grocery shop","q":"The little ___ on our street sells fresh food. Its fruit is in boxes outside."},
  {"word":"Pet shop","q":"The ___ sells food for rabbits, toys for dogs and beds for cats."},
  {"word":"Supermarket","q":"We filled a big trolley with food and soap at the ___ and paid at one of ten tills."},
  {"word":"Charity shop","q":"People give their old things to the ___. It sells them to help others."}
];
const readings = [
  {"word":"Bakery","story":"Ava follows a lovely smell down the street. Through a window, she sees a man taking hot bread out of an oven. She goes in to buy a roll.","q":"Where is Ava?"},
  {"word":"Department store","story":"Leo buys a puzzle on the top floor. He takes the escalator down to look at lamps. His sister is trying on shoes on the ground floor of the same shop.","q":"Which shop has all these departments?"},
  {"word":"Electronics shop","story":"Mina needs a new mouse. Her brother laughs and points to a cage. “No,” she says. “I need one for my computer!” They go to a shop full of laptops.","q":"Which shop do they visit?"},
  {"word":"Supermarket","story":"Tom and Dad do their weekly shopping. They push a trolley past long rows of food. They get milk, pasta and soap, then look for the shortest queue at the tills.","q":"Where are they shopping?"},
  {"word":"Charity shop","story":"Ella’s jacket is too small. She gives it to a shop. The shop sells it to another family and uses the money to help animals.","q":"Which shop gets Ella’s old jacket?"}
];
const guessWords = vocab.map(item => item.word);
const clueData = {
  "Bakery": ["It smells good here early in the morning.","Someone makes bread and cakes here.","A baker works here. It starts with B."],
  "Bookshop": ["You can find adventures here.","You can buy stories and comics to take home.","The first four letters are B-O-O-K."],
  "Clothes shop": ["There are mirrors here.","You can try on a new jacket or a dress.","It starts with C. The second word is shop."],
  "Department store": ["It can take a long time to see everything here.","You might buy a lamp on one floor and shoes on another.","Each part is called a department. The second word is store."],
  "Pharmacy": ["People often come here when they feel ill.","You can get medicine here.","A pharmacist works here. It starts with P."],
  "Electronics shop": ["Many things here need power.","You can try headphones and compare laptops here.","It starts with E. The second word is shop."],
  "Grocery shop": ["It is often a small place near your home.","There are boxes of fresh fruit and vegetables by the door.","You buy groceries here. It starts with G."],
  "Pet shop": ["Some of the customers have four legs!","You can buy fish food and dog toys here.","A cat or a dog can be a pet. The second word is shop."],
  "Supermarket": ["You can push a big trolley here.","There are long rows of food and things for your home.","It is one word. It starts with super and ends with market."],
  "Charity shop": ["You can give things to this shop for free.","It sells second-hand things to raise money for a good cause.","It starts with C. The money helps a charity."]
};
