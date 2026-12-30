// To add a question, copy a block. correctAnswer is the position in options, starting from 0.
const questions = [
  {
    question: 'What is the capital city of Australia?',
    options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
    correctAnswer: 2
  },
  {
    question: 'Which planet is known as the Red Planet?',
    options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
    correctAnswer: 0
  },
  {
    question: 'Who painted the famous artwork "Starry Night"?',
    options: ['Leonardo da Vinci', 'Vincent van Gogh', 'Pablo Picasso', 'Michelangelo'],
    correctAnswer: 1
  },
  {
    question: 'In which year did the United States land the first humans on the moon?',
    options: ['1969', '1972', '1965', '1975'],
    correctAnswer: 0
  },
  {
    question: "What is the world's largest ocean?",
    options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
    correctAnswer: 3
  },
  {
    question: 'Who wrote the novel "To Kill a Mockingbird"?',
    options: ['Harper Lee', 'F. Scott Fitzgerald', 'Ernest Hemingway', 'Mark Twain'],
    correctAnswer: 0
  },
  {
    question: 'What is the tallest mountain in the world?',
    options: ['Mount Everest', 'Mount Kilimanjaro', 'Mount McKinley (Denali)', 'Mount Fuji'],
    correctAnswer: 0
  },
  {
    question: 'Who is the author of the Harry Potter book series?',
    options: ['J.R.R. Tolkien', 'J.K. Rowling', 'C.S. Lewis', 'Stephen King'],
    correctAnswer: 1
  },
  {
    question: 'Who is the Greek god of the sea?',
    options: ['Zeus', 'Hades', 'Poseidon', 'Hermes'],
    correctAnswer: 2
  },
  {
    question: 'What is the largest organ in the human body?',
    options: ['Liver', 'Brain', 'Skin', 'Heart'],
    correctAnswer: 2
  },
  {
    question: 'Which planet is closest to the sun?',
    options: ['Venus', 'Mercury', 'Mars', 'Jupiter'],
    correctAnswer: 1
  }
];

const MAX_ATTEMPTS = 2;

const quizScreen = document.getElementById('screen');

let order = [];
let current = 0;
let score = 0;
let attempts = 0;

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Small helper: make an element with text and a class
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function startQuiz() {
  order = shuffleArray(questions);
  current = 0;
  score = 0;
  showQuestion();
}

function showQuestion() {
  const { question, options, correctAnswer } = order[current];
  const answer = options[correctAnswer];
  attempts = 0;

  const heading = make('h2', question);
  heading.tabIndex = -1;
  const list = make('div', '', 'options');
  const feedback = make('p', 'You have two tries.', 'feedback');
  feedback.setAttribute('role', 'status');

  shuffleArray(options).forEach(option => {
    const button = make('button', option);
    button.type = 'button';
    button.addEventListener('click', () => checkAnswer(button, answer, list, feedback));
    list.append(button);
  });

  quizScreen.replaceChildren(
    make('p', `Question ${current + 1} of ${order.length}. Score: ${score}`, 'progress'),
    heading, list, feedback
  );
  heading.focus();
}

function checkAnswer(button, answer, list, feedback) {
  attempts++;
  const isCorrect = button.textContent === answer;
  button.classList.add(isCorrect ? 'right' : 'wrong');
  button.disabled = true;

  if (isCorrect) {
    score++;
    feedback.textContent = 'Correct!';
  } else if (attempts < MAX_ATTEMPTS) {
    feedback.textContent = 'Not quite. You have one more try.';
    return;
  } else {
    feedback.textContent = `The answer is ${answer}.`;
  }

  // The question is finished: lock the options and offer the next step
  for (const option of list.children) {
    option.disabled = true;
    if (option.textContent === answer) option.classList.add('right');
  }
  const isLast = current === order.length - 1;
  const next = make('button', isLast ? 'See my score' : 'Next question', 'next');
  next.type = 'button';
  next.addEventListener('click', () => {
    current++;
    isLast ? showResult() : showQuestion();
  });
  quizScreen.append(next);
  next.focus();
}

function showResult() {
  const heading = make('h2', `You scored ${score} out of ${order.length}`);
  heading.tabIndex = -1;
  const again = make('button', 'Play again', 'next');
  again.type = 'button';
  again.addEventListener('click', startQuiz);
  quizScreen.replaceChildren(heading, again);
  heading.focus();
}

document.getElementById('start').addEventListener('click', startQuiz);
