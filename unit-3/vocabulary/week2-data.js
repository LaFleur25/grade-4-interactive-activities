// Week 2 · Going to for future plans. Meanings supplied by the teacher.
const vocab = [
  {word:'Artist', meaning:'A person who makes art, such as drawings, paintings, or sculptures.', example:'I am going to be an artist and make sculptures.'},
  {word:'Musician', meaning:'A person who plays a musical instrument or makes music.', example:'He is going to be a musician and play the guitar.'},
  {word:'Singer', meaning:'A person who sings songs.', example:'She is going to be a singer and sing on stage.'},
  {word:'Designer', meaning:'A person who creates new ideas for clothes, buildings, games, or other things.', example:'I am going to be a designer and design clothes.'},
  {word:'Actor', meaning:'A person who plays a character in a movie, TV show, or play.', example:'Tom is going to be an actor and act in a play.'},
  {word:'Animator', meaning:'A person who makes cartoons or animated movies.', example:'She is going to be an animator and make cartoons.'},
  {word:'Painter', meaning:'A person who paints pictures using paint and brushes.', example:'He is going to be a painter and paint landscapes.'},
  {word:'Author', meaning:'A person who writes books or stories.', example:'I am going to be an author and write stories.'},
  {word:'Dancer', meaning:'A person who dances to music.', example:'She is going to be a dancer and dance in a show.'},
  {word:'Photographer', meaning:'A person who takes pictures with a camera.', example:'He is going to be a photographer and take pictures of animals.'}
];
const pictureDescriptions = {
  Artist:'An artist shaping an animal sculpture from clay in an art studio.',
  Musician:'A musician playing an acoustic guitar beside a music stand.',
  Singer:'A singer singing into a microphone on a stage.',
  Designer:'A clothing designer sketching a dress beside fabric and a mannequin.',
  Actor:'An actor playing a royal character on a theatre stage.',
  Animator:'An animator drawing a cartoon rabbit on a computer and drawing tablet.',
  Painter:'A painter using a paintbrush and palette to paint a landscape on an easel.',
  Author:'An author writing a story in a notebook beside a stack of books.',
  Dancer:'A dancer practising a graceful dance in a dance studio.',
  Photographer:'A photographer using a camera to take a picture of flowers.'
};
const contexts = [
  {word:'Artist', q:'Mia wants to create drawings and sculptures. She is going to be an ______.'},
  {word:'Musician', q:'Leo loves playing musical instruments. He is going to be a ______ and play the guitar in a band.'},
  {word:'Singer', q:'Lily loves singing songs. She is going to be a ______ and sing on stage.'},
  {word:'Designer', q:'Ben has new ideas for clothes. He is going to be a ______ and design jackets.'},
  {word:'Actor', q:'Tom wants to play a character in a movie. He is going to be an ______.'},
  {word:'Animator', q:'Sara is going to make cartoons and animated movies. She wants to be an ______.'},
  {word:'Painter', q:'Max is going to use paint and brushes to paint pictures on canvas. He wants to be a ______.'},
  {word:'Author', q:'Anna is going to write books and stories. She wants to be an ______.'},
  {word:'Dancer', q:'Emma is going to dance to music in a show. She wants to be a ______.'},
  {word:'Photographer', q:'Jack is going to take pictures with his camera. He wants to be a ______.'}
];
const readings = [
  {word:'Designer', story:'Ruby has a notebook full of ideas for new clothes. She draws dresses and chooses different fabrics. When she grows up, she is going to turn her ideas into clothes.', q:'What is Ruby going to be?'},
  {word:'Animator', story:'Sam loves cartoons. He draws a rabbit in different poses on his computer. The pictures move to tell a story. He is going to make animated movies when he grows up.', q:'What is Sam going to be?'},
  {word:'Actor', story:'Alex is in the school play. He plays the king and says the king’s lines on stage. He wants to play different characters in movies when he grows up.', q:'What is Alex going to be?'},
  {word:'Author', story:'Nora loves making up stories. She writes about a dragon and its adventures. When she grows up, she is going to write books for children.', q:'What is Nora going to be?'},
  {word:'Photographer', story:'Leo carries his camera in the park. He takes pictures of birds and flowers. When he grows up, he is going to travel and take pictures of animals.', q:'What is Leo going to be?'}
];
const guessWords = vocab.map(item => item.word);
const clueData = {
  Artist:['I create things that people can look at.', 'I can make drawings, paintings, or sculptures.', 'I make art. My job starts with A.'],
  Musician:['You can hear my work.', 'I play an instrument, such as a guitar or piano.', 'My job is about making music. It starts with M.'],
  Singer:['You can hear me on a stage or in a recording.', 'I use my voice to perform.', 'I sing songs. My job starts with S.'],
  Designer:['I think of new ideas for how things can look or work.', 'I might plan new clothes, buildings, or games.', 'I design things. My job starts with D.'],
  Actor:['You might see me on a stage or a screen.', 'I pretend to be a different person and say their lines.', 'I play a character in a movie, TV show, or play. My job starts with A.'],
  Animator:['I help bring drawings to life.', 'I draw characters in different poses so they seem to move.', 'I make cartoons or animated movies. My job starts with A.'],
  Painter:['I make pictures.', 'I often put my canvas on an easel.', 'I use paint and brushes to paint pictures. My job starts with P.'],
  Author:['People read my work.', 'I create characters and adventures with words.', 'I write books or stories. My job starts with A.'],
  Dancer:['You might see me in a show.', 'I use my body to perform with rhythm.', 'I dance to music. My job starts with D.'],
  Photographer:['I capture moments that people can look at later.', 'I might work at a party or take pictures of animals.', 'I take pictures with a camera. My job starts with P.']
};
