
import QuestCollection from './QuestCollection'

const quests = [
  // EASY
  {
    id: 'condition-keeper',
    number: 'QUEST 01',
    difficulty: 'Easy',
    title: 'The Condition Keeper',
    topic: 'If / else statements',
    description: 'Help the gatekeeper decide whether the hero can enter.',
    code: `let level = 5;

if (level >= 5) {
  console.log("Welcome");
} else {
  console.log("Not ready");
}`,
    question: 'What will the console display?',
    options: ['Welcome', 'Not ready', 'true', 'error'],
    answer: 'Welcome',
    reward: 40,
    explanation: 'The condition level >= 5 is true, so the if block runs.'
  },
  {
    id: 'loop-lantern',
    number: 'QUEST 02',
    difficulty: 'Easy',
    title: 'The Loop Lantern',
    topic: 'For loops',
    description: 'Count how many times the lantern lights up.',
    code: `for (let i = 1; i <= 3; i++) {
  console.log("Light");
}`,
    question: 'How many times will Light be printed?',
    options: ['1', '2', '3', '4'],
    answer: '3',
    reward: 40,
    explanation: 'The loop runs for i = 1, 2, and 3: three times.'
  },
  {
    id: 'while-portal',
    number: 'QUEST 03',
    difficulty: 'Easy',
    title: 'The While Portal',
    topic: 'While loops',
    description: 'Discover how many times the portal opens.',
    code: `let energy = 1;

while (energy < 4) {
  console.log("Open");
  energy++;
}`,
    question: 'How many times will Open be printed?',
    options: ['2', '3', '4', '5'],
    answer: '3',
    reward: 50,
    explanation: 'Energy starts at 1 and increases to 4. The loop runs three times.'
  },

  // MEDIUM
  {
    id: 'nested-guardian',
    number: 'QUEST 04',
    difficulty: 'Medium',
    title: 'The Nested Guardian',
    topic: 'Nested conditions',
    description: 'Find out whether the hero passes both gates.',
    code: `let level = 8;
let hasKey = true;

if (level >= 5) {
  if (hasKey) {
    console.log("Gate open");
  }
}`,
    question: 'What will the console display?',
    options: ['Gate open', 'Gate closed', 'false', 'error'],
    answer: 'Gate open',
    reward: 60,
    explanation: 'Both conditions are true, so Gate open is printed.'
  },
  {
    id: 'array-loop',
    number: 'QUEST 05',
    difficulty: 'Medium',
    title: 'The Array Expedition',
    topic: 'Arrays and loops',
    description: 'Count the treasures discovered during the expedition.',
    code: `let treasures = ["Gold", "Ruby", "Silver"];

for (let i = 0; i < treasures.length; i++) {
  console.log(treasures[i]);
}`,
    question: 'How many times will console.log execute?',
    options: ['1', '2', '3', '4'],
    answer: '3',
    reward: 60,
    explanation: 'The array has three elements, so the loop runs three times.'
  },
  {
    id: 'pattern-caster',
    number: 'QUEST 06',
    difficulty: 'Medium',
    title: 'The Pattern Caster',
    topic: 'Loop increments',
    description: 'Decode the sequence of magical numbers.',
    code: `for (let i = 1; i <= 7; i += 3) {
  console.log(i);
}`,
    question: 'Which sequence will be printed?',
    options: ['1, 2, 3, 4', '1, 4, 7', '3, 6', '1, 4'],
    answer: '1, 4, 7',
    reward: 60,
    explanation: 'The counter starts at 1 and increases by 3: 1, 4, 7.'
  },

  // HARD
  {
    id: 'recursive-riddle',
    number: 'QUEST 07',
    difficulty: 'Hard',
    title: 'The Recursive Riddle',
    topic: 'Recursion',
    description: 'Follow the function as it calls itself.',
    code: `function countDown(n) {
  if (n === 0) return;

  console.log(n);
  countDown(n - 1);
}

countDown(3);`,
    question: 'What will be printed?',
    options: ['1, 2, 3', '3, 2, 1', '3, 2, 1, 0', '0, 1, 2, 3'],
    answer: '3, 2, 1',
    reward: 80,
    explanation: 'Each recursive call decreases n. The function stops when n reaches 0.'
  },
  {
    id: 'filter-trial',
    number: 'QUEST 08',
    difficulty: 'Hard',
    title: 'The Filter Trial',
    topic: 'Array filter method',
    description: 'Keep only the numbers that pass the magical test.',
    code: `let numbers = [2, 5, 8, 11];

let result = numbers.filter(n => n > 5);

console.log(result.length);`,
    question: 'What will the console display?',
    options: ['1', '2', '3', '4'],
    answer: '2',
    reward: 80,
    explanation: 'Only 8 and 11 are greater than 5, so the filtered array has two elements.'
  },
  {
    id: 'complexity-chamber',
    number: 'QUEST 09',
    difficulty: 'Hard',
    title: 'The Complexity Chamber',
    topic: 'Nested loop analysis',
    description: 'Count every operation performed inside the chamber.',
    code: `let count = 0;

for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 2; j++) {
    count++;
  }
}

console.log(count);`,
    question: 'What will the console display?',
    options: ['3', '5', '6', '9'],
    answer: '6',
    reward: 80,
    explanation: 'The outer loop runs 3 times and the inner loop runs 2 times per outer iteration: 3 × 2 = 6.'
  }
]

function LogicCavern({ completedQuestIds = [], onComplete }) {
  return (
    <QuestCollection
      title="Logic Cavern"
      subtitle="Master conditions, loops and algorithmic thinking."
      icon="🔮"
      quests={quests}
      completedQuestIds={completedQuestIds}
      onComplete={onComplete}
    />
  )
}

export default LogicCavern
