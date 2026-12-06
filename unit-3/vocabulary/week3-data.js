// Unit 3 · Week 3. Definitions supplied by the teacher, in the requested word order.
const vocab = [
  {word:'Glass',meaning:'A clear, hard material used for windows.',example:'The window is made of glass. We are going to clean it.'},
  {word:'Plastic',meaning:'A light material used to make many toys.',example:'We are going to collect old plastic toys for our project.'},
  {word:'Rubber',meaning:'A flexible material used to make car wheels.',example:'The tire is made of rubber. We are going to reuse it.'},
  {word:'Trash',meaning:"Things we throw away because we don't need them.",example:'We are going to put the trash in the bin.'},
  {word:'Jar',meaning:'A glass container used for food like jam or cookies.',example:'We are going to use an old jam jar to hold pencils.'},
  {word:'Tire',meaning:'The round, black rubber part of a car or a bike.',example:'We are going to turn an old tire into a garden planter.'},
  {word:'Bottle',meaning:'A container we use to drink water or juice.',example:'I am going to fill my water bottle before school.'},
  {word:'Made',meaning:'Built or produced from a material.',example:'This toy is made of wood. We are going to paint it.'},
  {word:'Use',meaning:'To do a job with an object or a tool.',example:'I am going to use a ruler to draw a straight line.'},
  {word:'Create',meaning:'To make something new.',example:'We are going to create a robot from old cardboard boxes.'}
];
const pictureDescriptions = {
  Glass:'Sunlight passing through a clear glass window pane in a wooden frame.',
  Plastic:'Lightweight colourful plastic toy bricks and a toy truck.',
  Rubber:'Hands bending a flexible rubber sheet beside rubber bands.',
  Trash:'A bin with discarded paper, a banana peel and an empty wrapper.',
  Jar:'A wide glass jam jar filled with red jam, with its lid beside it.',
  Tire:'A round black rubber tire with grooves and an open centre.',
  Bottle:'A reusable narrow-necked water bottle and its cap on a table.',
  Made:'A finished wooden toy car beside the pieces of wood it was made from.',
  Use:'A child using a ruler and pencil to draw a straight line.',
  Create:'Children making a new toy robot from clean cardboard boxes.'
};
const contexts = [
  {word:'Glass',q:'We can see through the clear, hard window pane. It is made of ______.'},
  {word:'Plastic',q:'These colourful toy bricks are made of a light material that can be moulded into shapes. They are made of ______.'},
  {word:'Rubber',q:'This flexible material bends and stretches. Car tires are made from it. It is ______.'},
  {word:'Trash',q:'We are going to pick up the things people have thrown away. We are going to collect the ______.'},
  {word:'Jar',q:'We are going to wash the wide glass container that held our strawberry jam. It is a ______.'},
  {word:'Tire',q:'The round, black part on the outside of my bike wheel is flat. We are going to repair the ______.'},
  {word:'Bottle',q:'I am going to fill this container with water, screw on its cap and drink from its narrow neck. It is a ______.'},
  {word:'Made',q:'This toy was built from wood. It is ______ of wood.'},
  {word:'Use',q:'I am going to ______ these scissors to cut a sheet of paper.'},
  {word:'Create',q:'Our team is going to design and make something new from old boxes. We are going to ______ a toy robot.'}
];
const readings = [
  {word:'Glass',story:'Leo wants light to come into his model house. He chooses a clear, hard material like the material in a real window. He is not choosing the soft material used for tires.',q:'Which material is Leo choosing?'},
  {word:'Rubber',story:'Mia is learning about materials. She bends a sample easily. Her teacher explains that this flexible material is used to make the black outer parts of car wheels.',q:'Which material is Mia learning about?'},
  {word:'Jar',story:'Dad finishes the strawberry jam. The wide glass container has a lid and is still useful. Ella is going to wash it and put her pencils inside it.',q:'What is Ella going to reuse?'},
  {word:'Made',story:'Ben shows the class a wooden toy. His teacher asks which word completes this description: “The toy is ___ of wood.” She wants the word that means built or produced from a material.',q:'Which word completes the teacher’s sentence?'},
  {word:'Create',story:'Sara’s group has clean cardboard boxes and paper tubes. They have an idea for a robot that does not exist yet. They are going to turn their idea into a new toy.',q:'Which word means what the group is going to do: make something new?'}
];
const guessWords = vocab.map(item=>item.word);
const clueData = {
  Glass:['I am a material, not a container.', 'I am hard and you can see through me.', 'Windows are often made of me. I start with G.'],
  Plastic:['I am a material used for many everyday objects.', 'I am light and can be shaped into colourful things.', 'Many toy bricks are made of me. I start with P.'],
  Rubber:['I am a flexible material.', 'I can bend and stretch.', 'Car tires are made of me. I start with R.'],
  Trash:['People do not want these things any more.', 'You may find these discarded things in a bin.', 'These are things we throw away. The word starts with T.'],
  Jar:['I am a container with a wide opening and a lid.', 'People often keep jam or cookies inside me.', 'I am usually made of glass. My three-letter name starts with J.'],
  Tire:['I am part of a car or a bike.', 'I am round, black and made of rubber.', 'I go around the outside of a wheel. My four-letter name starts with T.'],
  Bottle:['I am a container, often with a narrow neck and a cap.', 'You can fill me with water or juice.', 'You can drink from me. My name starts with B.'],
  Made:['This word tells you something was built or produced.', 'It can come before “of wood” or “of glass”.', 'Complete: “This toy is ___ of wood.” The word starts with M.'],
  Use:['This is an action word.', 'You do this with a tool to do a job.', 'You can do this with scissors to cut paper. My three-letter word starts with U.'],
  Create:['This is an action word.', 'An artist or inventor does this when making a new thing.', 'It means to make something new. The word starts with C.']
};
