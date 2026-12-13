// Unit 3 · Week 4. Word order and definitions follow the spelling worksheet.
const vocab = [
  {word:'Taller',meaning:'Higher or longer from top to bottom than someone else.',example:'My brother is taller than I am.'},
  {word:'The youngest',meaning:'The person who has the least age in a group, like a baby sister.',example:'My baby sister is the youngest person in our family.'},
  {word:'Camel',meaning:'A large desert animal with a long neck and one or two humps on its back.',example:'A camel can walk across the hot desert.'},
  {word:'Crocodile',meaning:'A large green animal with a long tail and big teeth that lives in water.',example:'We saw a crocodile by the river.'},
  {word:'Vehicle',meaning:'A machine like a car, bus, or train that carries people from one place to another.',example:'A school bus is a vehicle that carries children to school.'},
  {word:'Find',meaning:'To see or discover something that was lost or hidden.',example:'I looked under the sofa to find my missing teddy bear.'},
  {word:'Decide',meaning:'To make a choice about what you want to do.',example:'We need to decide which game to play first.'},
  {word:'Teach',meaning:'To help someone learn how to do something, just like a teacher does.',example:'My friend will teach me how to play chess.'},
  {word:'Think',meaning:'To use your brain to have an idea or solve a problem.',example:'Take a moment to think about the answer.'},
  {word:'Steal',meaning:'To take something that belongs to someone else without asking.',example:'It is wrong to steal someone else’s money.'}
];
const pictureDescriptions = {
  Taller:'Two children standing side by side, one reaching noticeably higher than the other.',
  'The youngest':'A baby sitting in front of two older siblings.',
  Camel:'A camel with two humps standing in a sandy desert.',
  Crocodile:'A green crocodile with a long tail and sharp teeth on a riverbank.',
  Vehicle:'A yellow school bus and a blue car travelling on a road.',
  Find:'A child discovering a lost teddy bear under a sofa.',
  Decide:'A child pointing to one of two board games.',
  Teach:'A teacher showing a child how to draw a star.',
  Think:'A child with her chin in her hand and a light bulb in a thought bubble.',
  Steal:'A masked storybook thief tiptoeing away with a framed painting.'
};
const contexts = [
  {word:'Taller',q:'My brother is 150 cm tall and I am 135 cm tall. He is ______ than I am.'},
  {word:'The youngest',q:'My baby sister is only one year old. She is ______ person in our family.'},
  {word:'Camel',q:'A ______ has humps on its back and can walk through the hot desert.'},
  {word:'Crocodile',q:'Look at that big green ______ in the river! It has very sharp teeth.'},
  {word:'Vehicle',q:'A school bus is a large ______ that takes children to school.'},
  {word:'Find',q:'I cannot ______ my English book. Where did I put it?'},
  {word:'Decide',q:'We have two games, but we must ______ which one to play first.'},
  {word:'Teach',q:'I know how to fold a paper airplane. I can ______ you how to make one.'},
  {word:'Think',q:'Before you answer the riddle, use your brain to ______ about what the clues mean.'},
  {word:'Steal',q:'It is wrong to ______ someone else’s toys or money.'}
];
const readings = [
  {word:'Taller',story:'Ada and Mel stand next to each other. Both have their feet flat on the floor, but the top of Ada’s head is higher than the top of Mel’s.',q:'Which word describes Ada compared with Mel?'},
  {word:'The youngest',story:'Ali is ten, his brother is six, and their sister Lina is two. Nobody else in their family is younger than Lina.',q:'Which phrase describes Lina?'},
  {word:'Vehicle',story:'The children travel to the museum in a bus. Their teacher explains that cars and trains can also carry people from one place to another.',q:'Which word can describe a bus, a car, or a train?'},
  {word:'Decide',story:'Sam can draw a picture or play chess after school. He considers both activities and chooses chess.',q:'Which word means to make a choice, as Sam did?'},
  {word:'Teach',story:'Ece knows how to tie her shoelaces. She shows her little brother each step and helps him practise until he can do it on his own.',q:'Which word means to help someone learn, as Ece did?'}
];
const guessWords = vocab.map(item=>item.word);
const clueData = {
  Taller:['This word compares height.', 'Say it about someone whose head reaches higher than another person’s.', 'Complete: “My brother is ___ than me.” It starts with T.'],
  'The youngest':['This phrase compares ages.', 'It describes the person with the fewest years in a group.', 'A baby might be ___ person in the family. The phrase starts with “the”.'],
  Camel:['I am an animal with a long neck.', 'You can see me in the desert.', 'I have one or two humps, and my name starts with C.'],
  Crocodile:['I am an animal that spends time in water.', 'I have a long tail and big, sharp teeth.', 'My name starts with C and has nine letters.'],
  Vehicle:['I help people get from one place to another.', 'A car, bus and train are all examples.', 'My name starts with V.'],
  Find:['This is something you can do after looking for a lost item.', 'Imagine you spot your missing book under the bed.', 'Complete: “I hope I can ___ my keys.” It starts with F.'],
  Decide:['This is an action you take when you have options.', 'You do it when you choose what to play.', 'It means to make up your mind and starts with D.'],
  Teach:['This action helps someone learn.', 'A friend can do it by showing you how to play a new game.', 'It starts with T and is part of the word “teacher”.'],
  Think:['This is something you do with your brain.', 'It can help you get an idea or solve a riddle.', 'Complete: “Let me ___ about it.” It starts with T.'],
  Steal:['This action involves something that belongs to another person.', 'You take it without their permission.', 'This five-letter action starts with S.']
};
