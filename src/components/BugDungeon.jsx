
import QuestCollection from './QuestCollection'

const quests = [
  // EASY
  {
    id: 'broken-spell',
    number: 'QUEST 01',
    difficulty: 'Easy',
    title: 'The Broken Spell',
    topic: 'Syntax errors',
    description: 'The wizard cannot cast the spell. Find the missing symbol.',
    code: `let message = "Hello"
console.log(message`,
    question: 'What is missing from the code?',
    options: [
      'A closing parenthesis )',
      'A semicolon ;',
      'A variable name',
      'A quotation mark'
    ],
    answer: 'A closing parenthesis )',
    reward: 50,
    explanation: 'console.log() needs a closing parenthesis to complete the function call.'
  },
  {
    id: 'false-potion',
    number: 'QUEST 02',
    difficulty: 'Easy',
    title: 'The False Potion',
    topic: 'Logical errors',
    description: 'Fix the condition so experienced players are welcomed.',
    code: `let level = 10;

if (level > 20) {
  console.log("Welcome!");
} else {
  console.log("Try again!");
}`,
    question: 'Which condition welcomes a player at level 10 or above?',
    options: [
      'level < 10',
      'level >= 10',
      'level === 5',
      'level < 5'
    ],
    answer: 'level >= 10',
    reward: 50,
    explanation: 'The >= operator checks whether level is greater than or equal to 10.'
  },
  {
    id: 'endless-loop',
    number: 'QUEST 03',
    difficulty: 'Easy',
    title: 'The Endless Loop',
    topic: 'Loop debugging',
    description: 'The dungeon door never stops opening. Find the problem.',
    code: `let count = 1;

while (count <= 3) {
  console.log(count);
}`,
    question: 'Why does this loop never end?',
    options: [
      'The variable is a string',
      'The condition is always false',
      'The count is never increased',
      'console.log is incorrect'
    ],
    answer: 'The count is never increased',
    reward: 60,
    explanation: 'The loop needs count++ inside it. Otherwise count remains 1 and the condition stays true.'
  },

  // MEDIUM
  {
    id: 'missing-return',
    number: 'QUEST 04',
    difficulty: 'Medium',
    title: 'The Missing Return',
    topic: 'Function debugging',
    description: 'Repair the function that refuses to return its result.',
    code: `function add(a, b) {
  a + b;
}

console.log(add(4, 3));`,
    question: 'What should be added to make the function return 7?',
    options: [
      'return before a + b',
      'console.log before a + b',
      'break after a + b',
      'continue before a + b'
    ],
    answer: 'return before a + b',
    reward: 60,
    explanation: 'A function needs a return statement to send a value back to its caller.'
  },
  {
    id: 'off-by-one',
    number: 'QUEST 05',
    difficulty: 'Medium',
    title: 'The Off-by-One Curse',
    topic: 'Loop boundaries',
    description: 'The treasure counter skips its final number.',
    code: `for (let i = 1; i < 5; i++) {
  console.log(i);
}`,
    question: 'What change prints numbers from 1 through 5?',
    options: [
      'Change i = 1 to i = 0',
      'Change i < 5 to i <= 5',
      'Change i++ to i--',
      'Remove the condition'
    ],
    answer: 'Change i < 5 to i <= 5',
    reward: 60,
    explanation: 'The <= operator includes 5, while < stops before 5.'
  },
  {
    id: 'scope-trap',
    number: 'QUEST 06',
    difficulty: 'Medium',
    title: 'The Scope Trap',
    topic: 'Variable scope',
    description: 'Find why the secret variable cannot be accessed.',
    code: `function reveal() {
  let secret = "Dragon";
}

console.log(secret);`,
    question: 'Why does this code cause an error?',
    options: [
      'secret is a number',
      'secret is inside the function scope',
      'console.log cannot display strings',
      'Functions cannot contain variables'
    ],
    answer: 'secret is inside the function scope',
    reward: 60,
    explanation: 'A variable declared with let inside a function cannot be accessed outside that function.'
  },

  // HARD
  {
    id: 'async-spell',
    number: 'QUEST 07',
    difficulty: 'Hard',
    title: 'The Async Spell',
    topic: 'Promises and async/await',
    description: 'Fix the spell that reads a promised value too early.',
    code: `function getPower() {
  return Promise.resolve(100);
}

async function showPower() {
  const power = getPower();
  console.log(power);
}

showPower();`,
    question: 'What change gets the resolved value 100?',
    options: [
      'Use await getPower()',
      'Use return getPower() inside console.log',
      'Replace Promise with Array',
      'Use setTimeout around getPower'
    ],
    answer: 'Use await getPower()',
    reward: 80,
    explanation: 'Inside an async function, await waits for the promise to resolve and gives the value 100.'
  },
  {
    id: 'mutation-mystery',
    number: 'QUEST 08',
    difficulty: 'Hard',
    title: 'The Mutation Mystery',
    topic: 'Array mutation',
    description: 'Discover why the original array changes unexpectedly.',
    code: `let original = [1, 2, 3];
let copy = original;

copy.push(4);

console.log(original.length);`,
    question: 'What will the console display?',
    options: ['3', '4', '1', 'undefined'],
    answer: '4',
    reward: 80,
    explanation: 'Both variables reference the same array. Pushing 4 through copy also changes original.'
  },
  {
    id: 'stale-state',
    number: 'QUEST 09',
    difficulty: 'Hard',
    title: 'The Stale State',
    topic: 'Asynchronous debugging',
    description: 'The result is different from what the developer expected.',
    code: `let total = 0;

function add(value) {
  total = total + value;
}

add(5);
add(3);

console.log(total);`,
    question: 'What will the console display?',
    options: ['0', '5', '8', '15'],
    answer: '8',
    reward: 80,
    explanation: 'The first call changes total to 5. The second adds 3, making the final value 8.'
  }
]

function BugDungeon({ completedQuestIds = [], onComplete }) {
  return (
    <QuestCollection
      title="Bug Dungeon"
      subtitle="Find hidden errors, repair broken code and master debugging."
      icon="🐉"
      quests={quests}
      completedQuestIds={completedQuestIds}
      onComplete={onComplete}
    />
  )
}

export default BugDungeon
