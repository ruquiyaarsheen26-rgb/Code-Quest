
import QuestCollection from './QuestCollection'

const quests = [
  // EASY
  {
    id: 'missing-variable',
    number: 'QUEST 01',
    difficulty: 'Easy',
    title: 'The Missing Variable',
    topic: 'Variables and assignment',
    description: 'Help the forest guardian discover the correct output.',
    code: `let score = 10;
score += 5;
console.log(score);`,
    question: 'What will the console display?',
    options: ['10', '15', '20', '25'],
    answer: '15',
    reward: 30,
    explanation: 'The += operator adds 5 to the existing value of score.'
  },
  {
    id: 'type-oracle',
    number: 'QUEST 02',
    difficulty: 'Easy',
    title: 'The Type Oracle',
    topic: 'JavaScript data types',
    description: 'Identify the type of a mysterious value.',
    code: `let spell = "Dragon";
console.log(typeof spell);`,
    question: 'What will typeof spell return?',
    options: ['number', 'string', 'boolean', 'undefined'],
    answer: 'string',
    reward: 30,
    explanation: 'Text inside quotes is a string. typeof tells us the data type.'
  },
  {
    id: 'logic-gate',
    number: 'QUEST 03',
    difficulty: 'Easy',
    title: 'The Logic Gate',
    topic: 'Comparison and logical operators',
    description: 'Solve the ancient gate’s logical puzzle.',
    code: `let power = 10;
console.log(power > 5 && power < 20);`,
    question: 'What will the console display?',
    options: ['true', 'false', 'undefined', 'error'],
    answer: 'true',
    reward: 40,
    explanation: 'Both conditions are true, so && returns true.'
  },

  // MEDIUM
  {
    id: 'function-enchantment',
    number: 'QUEST 04',
    difficulty: 'Medium',
    title: 'The Function Enchantment',
    topic: 'Functions and return values',
    description: 'Activate the guardian’s calculation spell.',
    code: `function multiply(a, b) {
  return a * b;
}

console.log(multiply(4, 3));`,
    question: 'What will the function return?',
    options: ['7', '12', '16', '43'],
    answer: '12',
    reward: 50,
    explanation: 'The function multiplies 4 by 3 and returns 12.'
  },
  {
    id: 'array-treasure',
    number: 'QUEST 05',
    difficulty: 'Medium',
    title: 'The Array Treasure',
    topic: 'Arrays and indexing',
    description: 'Find the treasure hidden inside the array.',
    code: `let treasures = ["Gold", "Ruby", "Crown"];
console.log(treasures[1]);`,
    question: 'Which treasure will be displayed?',
    options: ['Gold', 'Ruby', 'Crown', 'undefined'],
    answer: 'Ruby',
    reward: 50,
    explanation: 'Array indexing starts at 0. Index 1 contains Ruby.'
  },
  {
    id: 'loop-forest',
    number: 'QUEST 06',
    difficulty: 'Medium',
    title: 'The Looping Forest',
    topic: 'For loops',
    description: 'Count the magical numbers.',
    code: `for (let i = 2; i <= 6; i += 2) {
  console.log(i);
}`,
    question: 'Which numbers will be printed?',
    options: [
      '2, 4, 6',
      '2, 3, 4, 5, 6',
      '1, 3, 5',
      '2, 4'
    ],
    answer: '2, 4, 6',
    reward: 50,
    explanation: 'The loop starts at 2 and increases by 2 until it reaches 6.'
  },

  // HARD
  {
    id: 'closure-guardian',
    number: 'QUEST 07',
    difficulty: 'Hard',
    title: 'The Closure Guardian',
    topic: 'Closures and scope',
    description: 'Discover the secret value protected inside a function.',
    code: `function createSpell() {
  let power = 10;

  return function() {
    power += 5;
    return power;
  };
}

const cast = createSpell();
console.log(cast());`,
    question: 'What will the console display?',
    options: ['5', '10', '15', 'undefined'],
    answer: '15',
    reward: 70,
    explanation: 'The returned function remembers the power variable through a closure and adds 5.'
  },
  {
    id: 'map-transformation',
    number: 'QUEST 08',
    difficulty: 'Hard',
    title: 'The Map Transformation',
    topic: 'Array map method',
    description: 'Transform every number into its magical double.',
    code: `let numbers = [2, 4, 6];

let result = numbers.map(n => n * 2);

console.log(result[2]);`,
    question: 'What will the console display?',
    options: ['4', '8', '12', '6'],
    answer: '12',
    reward: 70,
    explanation: 'map doubles every element. The resulting array is [4, 8, 12], so index 2 is 12.'
  },
  {
    id: 'callback-trial',
    number: 'QUEST 09',
    difficulty: 'Hard',
    title: 'The Callback Trial',
    topic: 'Callbacks',
    description: 'Follow the callback to uncover the final message.',
    code: `function greet(name, callback) {
  return callback(name);
}

const result = greet("Mage", name => {
  return "Welcome " + name;
});

console.log(result);`,
    question: 'What will the console display?',
    options: [
      'Mage',
      'Welcome Mage',
      'Welcome',
      'undefined'
    ],
    answer: 'Welcome Mage',
    reward: 70,
    explanation: 'The callback receives Mage and returns the string Welcome Mage.'
  }
]

function Quest({ completedQuestIds = [], onComplete }) {
  return (
    <QuestCollection
      title="Syntax Forest"
      subtitle="Master JavaScript, from your first variables to advanced concepts."
      icon="🌲"
      quests={quests}
      completedQuestIds={completedQuestIds}
      onComplete={onComplete}
    />
  )
}

export default Quest
