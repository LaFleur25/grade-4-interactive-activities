// SW415 • G4 Flyers Spelling Booklet, pp. 29–30.
// The card order and meanings follow sections A and B. Hints use simpler language.
const vocab = [
  {
    word: 'Donate',
    meaning: 'To give your old toys or clothes to help other people.',
    example: 'We are going to donate our old coats to a charity shop.',
    alt: 'A girl puts a jumper in a box of clothes and toys for other children.',
    hint: 'You give something away to help someone who needs it.',
    clues: ['You can do this with clothes that are too small for you.', 'You give them to a charity shop to help others.', 'It starts with D and ends in A-T-E.']
  },
  {
    word: 'Landfill',
    meaning: 'A very big place outside where we put all our rubbish.',
    example: 'The lorry takes our rubbish to a landfill.',
    alt: 'A yellow lorry tips rubbish onto a large pile outside the town.',
    hint: 'Lorries bring rubbish to this big place outside town.',
    clues: ['This place is usually outside the town.', 'Lorries take rubbish here. People cover it with earth.', 'It has eight letters. The first four are L-A-N-D.']
  },
  {
    word: 'Shoebox',
    meaning: 'A cardboard box for your new shoes.',
    example: 'My new trainers are in the orange shoebox.',
    alt: 'A pair of blue trainers inside an open cardboard box.',
    hint: 'Your new trainers come in this cardboard box.',
    clues: ['I have a lid. I am often made of cardboard.', 'You can find a pair of new shoes inside me.', 'I start with S and end in B-O-X. Write one word.']
  },
  {
    word: 'Waste',
    meaning: 'Things we throw away or using too much of something.',
    example: 'We have less waste when we use both sides of the paper.',
    alt: 'An apple core, a banana skin and crumpled paper on the ground by a bin.',
    hint: 'This is what we throw away, like fruit skins and old paper.',
    clues: ['There is often some of this after lunch.', 'Banana skins and empty packets in the bin are examples.', 'It has five letters. It starts with W and ends with E.']
  },
  {
    word: 'Share',
    meaning: 'To play with your toys together with a friend.',
    example: 'I share my blocks with Tom. We build a tower together.',
    alt: 'Two friends play with the same set of building blocks.',
    hint: 'You and a friend use the same toy together.',
    clues: ['Two friends can do this with one game.', 'It is still your game, but you let your friend play with you.', 'It starts with S-H and rhymes with care.']
  },
  {
    word: 'Reuse',
    meaning: 'To use something again and not throw it in the rubbish.',
    example: 'I reuse an empty jam jar to hold my pencils.',
    alt: 'A boy puts coloured pencils in an empty jam jar.',
    hint: 'You keep something and use it again just as it is.',
    clues: ['An empty jar can still be useful.', 'You keep the same jar and use it again for your pencils.', 'It starts with R-E and ends in U-S-E.']
  },
  {
    word: 'Reduce',
    meaning: 'To use less of something, like using less water or plastic.',
    example: 'We take shorter showers to reduce the amount of water we use.',
    alt: 'A child turns off the tap while brushing her teeth.',
    hint: 'You make an amount smaller. For example, you use less water.',
    clues: ['Think about using less water at home.', 'You turn off the tap to ___ the amount of water you use.', 'It starts with R-E and ends in C-E. It has six letters.']
  },
  {
    word: 'Recycle',
    meaning: 'To make new things from old plastic, paper, or glass.',
    example: 'They recycle old bottles to make new glass jars.',
    alt: 'A boy puts an empty plastic bottle into a green bin with three arrows.',
    hint: 'Old bottles or paper are turned into new things.',
    clues: ['Look for the sign with three arrows on a bin.', 'A factory can turn old paper into new paper this way.', 'It starts with R-E and ends in C-L-E.']
  },
  {
    word: 'Make',
    meaning: 'To build, create, or produce a new thing.',
    example: 'Let’s make a toy robot for the school show!',
    alt: 'A girl builds a toy robot at her craft table.',
    hint: 'You build or create something new.',
    clues: ['You can do this in the kitchen or in art class.', 'We can ___ a cake with flour and eggs.', 'It has four letters. It starts with M and rhymes with cake.']
  },
  {
    word: 'Generous',
    meaning: 'A kind person who likes to give things to others.',
    example: 'Leo is generous. He gives his friends some of his biscuits.',
    alt: 'A smiling boy offers a plate of biscuits to his friends.',
    hint: 'This word describes someone who is happy to give things to others.',
    clues: ['This word tells us what a person is like.', 'My friend loves giving people presents. She is very ___.', 'It starts with G and ends in O-U-S.']
  }
];

// Each question has three chosen alternatives. Only the target fits the clue.
const meaningQuestions = [
  ['Donate', 'You give toys to a charity so other children can keep them. What do you do?', ['Share','Reduce','Make'], 'You give the toys away to help other children.'],
  ['Landfill', 'Where do lorries take rubbish so it can be covered with earth?', ['Waste','Farm','Playground'], 'A landfill is a place. Waste is what the lorries carry.'],
  ['Shoebox', 'What do new shoes usually come in at the shop?', ['Suitcase','School bag','Basket'], 'A shoebox is a cardboard box for a pair of shoes.'],
  ['Waste', 'What do we call things we throw away, like old food and dirty paper?', ['Landfill','Lunch','Paper bag'], 'Waste is the rubbish. A landfill is a place for it.'],
  ['Share', 'You and your friend play with the same toys together. What do you do?', ['Donate','Make','Recycle'], 'You both play with the toys. You still own them.'],
  ['Reuse', 'You use the same bag again and again. What do you do with the bag?', ['Recycle','Donate','Reduce'], 'It is still the same bag. You use it again.'],
  ['Reduce', 'Which word means to make an amount smaller?', ['Reuse','Recycle','Share'], 'When you reduce an amount, you have less of it.'],
  ['Recycle', 'A factory turns old newspapers into new paper. What does it do with the old newspapers?', ['Reuse','Donate','Reduce'], 'The factory changes the old paper into new paper.'],
  ['Make', 'Which word means to build or create something?', ['Share','Donate','Reduce'], 'You make something when you create it.'],
  ['Generous', 'Which word describes a person who loves giving things to others?', ['Clever','Stubborn','Strong'], 'Generous tells us what the person is like.']
];

const contexts = [
  ['Donate', 'My coat is too small for me. I want to ___ it to a charity shop.', ['Share','Reduce','Make'], 'You give your coat to the shop to help someone else.'],
  ['Landfill', 'The lorry took the rubbish to a ___ outside town. A machine covered it with earth.', ['Bookshop','Farm','Playground'], 'The lorry takes the rubbish to a place called a landfill.'],
  ['Shoebox', 'I took my new boots out of the cardboard ___. Now I keep my toy cars in it.', ['Landfill','Bakery','Bottle'], 'The box came with the boots. Now the cars fit inside it.'],
  ['Waste', 'We eat all our lunch now. There is less food ___ in our bin.', ['Shop','Box','Bag'], 'Food that we throw away is food waste.'],
  ['Share', 'We have one board game. Let’s ___ it and play together!', ['Donate','Recycle','Reduce'], 'Both friends can play the same game at the same time.'],
  ['Reuse', 'Don’t throw the gift bag away! We can ___ it for Dad’s present next week.', ['Recycle','Reduce','Donate'], 'The bag stays the same. We can put another present in it.'],
  ['Reduce', 'Our class wants to ___ the number of plastic cups we use from ten to five.', ['Recycle','Reuse','Share'], 'Five is fewer than ten. We want to use fewer cups.'],
  ['Recycle', 'At this factory, workers ___ old glass bottles. They melt the glass to make new jars.', ['Share','Reuse','Donate'], 'They melt the glass. The old bottles become new jars.'],
  ['Make', 'First, mix the eggs and flour. We are going to ___ a cake for Mum.', ['Borrow','Lend','Reduce'], 'Eggs and flour are things we use to make a cake.'],
  ['Generous', 'Ben gave his last two stickers to his friends. That was very ___ of him!', ['Clever','Strong','Stubborn'], 'Giving away his last stickers was a kind thing to do.']
];

const readings = [
  ['Donate', 'Lily has two warm coats. She takes one to a charity shop. A child who needs it can keep it.', 'What does Lily do with the coat?', ['Share','Reuse','Recycle'], 'Lily gives the coat away. The other child can keep it.'],
  ['Share', 'Max has a toy train. He and Ada take turns driving it around the track. Max takes it home after they play.', 'What does Max do with his train when Ada is there?', ['Donate','Make','Reduce'], 'They take turns playing. Max keeps his train.'],
  ['Reuse', 'Eva washes an empty jam jar. She puts some flowers in it. It is still the same jar.', 'What does Eva do with the jar?', ['Recycle','Donate','Reduce'], 'She uses the same jar again, this time for flowers.'],
  ['Reduce', 'Last week our class used 20 sheets of paper. This week we used 12 sheets for the same work.', 'What did we do to the number of sheets we used?', ['Reuse','Recycle','Share'], 'We went from 20 sheets to 12, so we used less paper.'],
  ['Recycle', 'Old plastic bottles go to a factory. A machine cuts them into tiny pieces. Workers turn the pieces into new school bags.', 'What do the workers do with the bottles?', ['Reuse','Donate','Share'], 'The bottles become new material for bags. They are no longer bottles.']
];
