/* Original A2 Flyers-oriented practice. Images are shared with Week 2 vocabulary. */
window.GOING_TO_JUMBLED = [
  ['Build the plan. Think about who, what and where.', 'My friends are going to make a model of a castle tomorrow.', {time:'tomorrow', tip:'My friends is plural: start with the subject, then are going to.'}],
  ['Build the question about a place.', 'Where is your sister going to take pictures this weekend?', {time:'this weekend', tip:'A place question starts Where + is + your sister.'}],
  ['Build a negative plan with a reason.', 'We are not going to play outside because it is raining.', {tip:'Keep not after are. The because part explains the reason.'}],
  ['Build the plan with two actions.', 'I am going to sing and dance at the party.', {time:'at the party', alternatives:['I am going to dance and sing at the party.'], tip:'Use am going to once, then join the two actions with and.'}],
  ['Build a question about two people.', 'Are Tom and Jane going to sing in the school show tonight?', {time:'tonight', tip:'Tom and Jane need Are at the beginning of the question.'}],
  ['Build the plan about a future job.', 'My brother is going to be a photographer when he grows up.', {alternatives:['When he grows up my brother is going to be a photographer.'], tip:'Use be after going to. Keep when he grows up together.'}],
  ['Build the plan. Include the time and place.', 'They are going to have a picnic near the river next Sunday.', {time:'next Sunday', tip:'The place is near the river. The time is next Sunday.'}],
  ['Build the negative plan. Keep both actions.', 'Ella is not going to sing or dance in the concert tomorrow.', {time:'tomorrow', alternatives:['Ella is not going to dance or sing in the concert tomorrow.'], tip:'Is not going to applies to both actions joined by or.'}],
  ['Build the question about a time.', 'What time are we going to meet our friends at the station?', {tip:'Start What time + are + we. At the station is the place.'}],
  ['Build a plan with a reason.', 'I am going to take my camera because I want to photograph birds.', {tip:'The plan is taking the camera. Because introduces the reason.'}],
  ['Build the plan with a longer subject.', 'The children in my class are going to paint a big poster.', {tip:'The whole subject is The children in my class. It needs are.'}],
  ['Build the negative plan. Include the time.', 'My parents are not going to drive to the city this Saturday.', {time:'this Saturday', tip:'Parents is plural. Put not after are and use the base verb drive.'}],
  ['Build the question about someone’s plan.', 'Is your best friend going to write a story about a dragon?', {tip:'Your best friend is one person. Use Is before that subject.'}],
  ['Build the plan with two different people.', 'I am going to draw the characters and Sam is going to write the story.', {alternatives:['Sam is going to write the story and I am going to draw the characters.'], tip:'There are two subjects: I needs am and Sam needs is.'}],
  ['Build the question about a future activity.', 'What are the children going to do at the art club tomorrow?', {time:'tomorrow', tip:'Start What are the children going to do. Keep at the art club together.'}],
  ['Build the plan with the correct order of activities.', 'We are going to watch a film at home after dinner tonight.', {time:'tonight', alternatives:['We are going to watch a film at home tonight after dinner.'], tip:'At home gives the place. After dinner gives the order of activities.'}],
  ['Build the negative plan with a reason.', 'Ben is not going to take his guitar because he is going to dance.', {tip:'Ben has two different plans: not take the guitar, but dance.'}],
  ['Build the question about the reason for a plan.', 'Why are you going to make a cake for your teacher tomorrow?', {time:'tomorrow', tip:'Why asks for a reason. Put are before you in the question.'}],
  ['Build the plan about a future job.', 'Lucy is going to be an author and write books for children.', {alternatives:['Lucy is going to write books for children and be an author.'], tip:'Use be an author, then join the second base verb with and.'}],
  ['Build a sentence that compares two plans.', 'We are going to visit the castle but we are not going to go inside.', {alternatives:['We are not going to go inside but we are going to visit the castle.'], tip:'The part after but is negative. Each we needs are going to.'}]
];

window.GOING_TO_PICTURES = [
  [
    "Make a negative sentence.",
    "Nora is not going to sing at the festival.",
    {
      "mode": "negative",
      "image": "singer",
      "subject": "Nora",
      "source": "Nora is going to sing at the festival.",
      "alt": "An illustration of the activity in the plan: singer.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ],
  [
    "Make a negative sentence.",
    "Hugo is not going to play the guitar on Friday.",
    {
      "mode": "negative",
      "image": "musician",
      "subject": "Hugo",
      "source": "Hugo is going to play the guitar on Friday.",
      "alt": "An illustration of the activity in the plan: musician.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ],
  [
    "Make a yes/no question.",
    "Is Sofia going to take pictures in the garden?",
    {
      "mode": "question",
      "image": "photographer",
      "subject": "Sofia",
      "source": "Sofia is going to take pictures in the garden.",
      "alt": "An illustration of the activity in the plan: photographer.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Move am, is or are before the subject."
    }
  ],
  [
    "Make a negative sentence.",
    "Grace is not going to design a hat for her friend.",
    {
      "mode": "negative",
      "image": "designer",
      "subject": "Grace",
      "source": "Grace is going to design a hat for her friend.",
      "alt": "An illustration of the activity in the plan: designer.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ],
  [
    "Make a yes/no question.",
    "Is Oliver going to paint a picture of the sea?",
    {
      "mode": "question",
      "image": "painter",
      "subject": "Oliver",
      "source": "Oliver is going to paint a picture of the sea.",
      "alt": "An illustration of the activity in the plan: painter.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Move am, is or are before the subject."
    }
  ],
  [
    "Make a negative sentence.",
    "Alice is not going to write a book about space.",
    {
      "mode": "negative",
      "image": "author",
      "subject": "Alice",
      "source": "Alice is going to write a book about space.",
      "alt": "An illustration of the activity in the plan: author.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ],
  [
    "Make a yes/no question.",
    "Are the girls going to dance at the party?",
    {
      "mode": "question",
      "image": "dancer",
      "subject": "The girls",
      "source": "The girls are going to dance at the party.",
      "alt": "An illustration of the activity in the plan: dancer.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Move am, is or are before the subject."
    }
  ],
  [
    "Make a negative sentence.",
    "Harry is not going to act in a funny film.",
    {
      "mode": "negative",
      "image": "actor",
      "subject": "Harry",
      "source": "Harry is going to act in a funny film.",
      "alt": "An illustration of the activity in the plan: actor.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ],
  [
    "Make a yes/no question.",
    "Is Oscar going to make a cartoon about robots?",
    {
      "mode": "question",
      "image": "animator",
      "subject": "Oscar",
      "source": "Oscar is going to make a cartoon about robots.",
      "alt": "An illustration of the activity in the plan: animator.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Move am, is or are before the subject."
    }
  ],
  [
    "Make a negative sentence.",
    "The artists are not going to make a clay animal.",
    {
      "mode": "negative",
      "image": "artist",
      "subject": "The artists",
      "source": "The artists are going to make a clay animal.",
      "alt": "An illustration of the activity in the plan: artist.",
      "extra": [
        "does",
        "doing"
      ],
      "tip": "Put not after am, is or are."
    }
  ]
];
