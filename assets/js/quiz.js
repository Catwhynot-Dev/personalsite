const QUESTIONS = [
  {
    prompt: 'Which bone is also known as the collarbone?',
    choices: ['Scapula', 'Clavicle', 'Humerus', 'Sternum'],
    answer: 'Clavicle',
    explanation:
      'The clavicle sits horizontally between the sternum and scapula, acting as a structural brace for the shoulder.',
    tags: ['Skeletal system'],
  },
  {
    prompt: 'What is the primary function of the cerebellum?',
    choices: [
      'Regulating heart rate',
      'Coordinating movement and balance',
      'Processing visual information',
      'Controlling hormone release',
    ],
    answer: 'Coordinating movement and balance',
    explanation:
      'The cerebellum integrates sensory signals to fine-tune motor activity, balance, and posture.',
    tags: ['Nervous system'],
  },
  {
    prompt: 'Which chamber of the heart receives oxygen-rich blood from the lungs?',
    choices: [
      'Left ventricle',
      'Right ventricle',
      'Right atrium',
      'Left atrium',
    ],
    answer: 'Left atrium',
    explanation:
      'Pulmonary veins deliver oxygenated blood from the lungs to the left atrium before it moves into the left ventricle.',
    tags: ['Cardiovascular system'],
  },
  {
    prompt: 'What is the largest organ in the human body by surface area and weight?',
    choices: ['Liver', 'Skin', 'Lungs', 'Large intestine'],
    answer: 'Skin',
    explanation:
      'The skin comprises the integumentary system and acts as the first line of defense against pathogens.',
    tags: ['Integumentary system'],
  },
  {
    prompt: 'Which muscle group is primarily responsible for knee extension?',
    choices: ['Hamstrings', 'Quadriceps', 'Gastrocnemius', 'Gluteus maximus'],
    answer: 'Quadriceps',
    explanation: 'The quadriceps femoris extends the knee and is essential for standing and walking.',
    tags: ['Muscular system'],
  },
  {
    prompt: 'Which organ filters blood to remove old or damaged red blood cells?',
    choices: ['Spleen', 'Kidneys', 'Pancreas', 'Thymus'],
    answer: 'Spleen',
    explanation:
      'The spleen monitors circulating blood, removing aged red blood cells and initiating immune responses.',
    tags: ['Lymphatic system'],
  },
  {
    prompt: 'Which structure prevents food from entering the trachea during swallowing?',
    choices: ['Epiglottis', 'Uvula', 'Soft palate', 'Vocal cords'],
    answer: 'Epiglottis',
    explanation:
      'The epiglottis is a flap of cartilage that folds down to cover the trachea when you swallow.',
    tags: ['Respiratory system'],
  },
  {
    prompt: 'What is the functional unit of the kidney responsible for filtering blood?',
    choices: ['Nephron', 'Alveolus', 'Neuron', 'Hepatocyte'],
    answer: 'Nephron',
    explanation:
      'Each nephron filters blood plasma, reabsorbing useful molecules and forming urine from waste products.',
    tags: ['Urinary system'],
  },
  {
    prompt: 'Which cranial nerve is responsible for vision?',
    choices: ['Olfactory nerve (CN I)', 'Optic nerve (CN II)', 'Trigeminal nerve (CN V)', 'Facial nerve (CN VII)'],
    answer: 'Optic nerve (CN II)',
    explanation: 'The optic nerve transmits visual information from the retina to the brain.',
    tags: ['Nervous system'],
  },
  {
    prompt: 'What is the name of the valve between the left atrium and left ventricle?',
    choices: ['Aortic valve', 'Pulmonary valve', 'Mitral valve', 'Tricuspid valve'],
    answer: 'Mitral valve',
    explanation:
      'Also called the bicuspid valve, it ensures one-way blood flow from the left atrium to the left ventricle.',
    tags: ['Cardiovascular system'],
  },
];

const TOTAL_QUESTIONS = 5;

const quizCard = document.querySelector('#quiz-card');
const questionEl = document.querySelector('#quiz-question');
const choicesList = document.querySelector('#quiz-choices');
const feedbackEl = document.querySelector('#quiz-feedback');
const nextButton = document.querySelector('#quiz-next');
const summarySection = document.querySelector('#quiz-summary');
const summaryScore = document.querySelector('#quiz-summary-score');
const summaryTips = document.querySelector('#quiz-summary-tips');
const restartButton = document.querySelector('#quiz-restart');
const progressEl = document.querySelector('#quiz-progress');
const scoreEl = document.querySelector('#quiz-score');
const streakEl = document.querySelector('#quiz-streak');
const yearEl = document.querySelector('#year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

let roundQuestions = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let incorrectTags = new Map();

const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const selectRoundQuestions = () => shuffle(QUESTIONS).slice(0, TOTAL_QUESTIONS);

const updateMeta = () => {
  progressEl.textContent = `${Math.min(currentIndex + 1, TOTAL_QUESTIONS)} / ${TOTAL_QUESTIONS}`;
  scoreEl.textContent = String(score);
  streakEl.textContent = String(streak);
};

const resetState = () => {
  feedbackEl.textContent = '';
  nextButton.disabled = true;
  choicesList.innerHTML = '';
};

const showQuestion = () => {
  resetState();
  const question = roundQuestions[currentIndex];
  if (!question) {
    showSummary();
    return;
  }
  questionEl.textContent = question.prompt;
  nextButton.textContent = currentIndex === TOTAL_QUESTIONS - 1 ? 'View results' : 'Next question';
  const shuffledChoices = shuffle(question.choices);
  shuffledChoices.forEach((choice) => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = choice;
    button.addEventListener('click', () => handleChoice(button, question));
    li.appendChild(button);
    choicesList.appendChild(li);
  });
  updateMeta();
};

const handleChoice = (button, question) => {
  if (nextButton.disabled === false) {
    return;
  }

  const buttons = [...choicesList.querySelectorAll('button')];
  buttons.forEach((choiceButton) => {
    choiceButton.disabled = true;
    if (choiceButton.textContent === question.answer) {
      choiceButton.classList.add('is-correct');
    }
  });

  const isCorrect = button.textContent === question.answer;
  if (isCorrect) {
    score += 1;
    streak += 1;
    feedbackEl.textContent = `✅ Correct! ${question.explanation}`;
  } else {
    streak = 0;
    button.classList.add('is-incorrect');
    feedbackEl.textContent = `❌ Not quite. ${question.explanation}`;
    question.tags.forEach((tag) => {
      incorrectTags.set(tag, (incorrectTags.get(tag) ?? 0) + 1);
    });
  }

  updateMeta();
  nextButton.disabled = false;
};

const showSummary = () => {
  quizCard.hidden = true;
  summarySection.hidden = false;
  summaryScore.textContent = `You scored ${score} out of ${TOTAL_QUESTIONS}.`;

  summaryTips.innerHTML = '';
  if (incorrectTags.size === 0) {
    const li = document.createElement('li');
    li.textContent = 'Perfect round! Try another run to keep the knowledge fresh.';
    summaryTips.appendChild(li);
  } else {
    [...incorrectTags.entries()]
      .sort((a, b) => b[1] - a[1])
      .forEach(([tag, count]) => {
        const li = document.createElement('li');
        li.textContent = `Review the ${tag.toLowerCase()} — you missed ${count} question${count > 1 ? 's' : ''}.`;
        summaryTips.appendChild(li);
      });
  }
};

const nextQuestion = () => {
  currentIndex += 1;
  if (currentIndex >= TOTAL_QUESTIONS) {
    showSummary();
  } else {
    showQuestion();
  }
};

const restartQuiz = () => {
  roundQuestions = selectRoundQuestions();
  currentIndex = 0;
  score = 0;
  streak = 0;
  incorrectTags = new Map();
  quizCard.hidden = false;
  summarySection.hidden = true;
  showQuestion();
};

if (
  quizCard &&
  questionEl &&
  choicesList &&
  feedbackEl &&
  nextButton &&
  summarySection &&
  restartButton &&
  progressEl &&
  scoreEl &&
  streakEl
) {
  nextButton.addEventListener('click', nextQuestion);
  restartButton.addEventListener('click', restartQuiz);
  roundQuestions = selectRoundQuestions();
  showQuestion();
}
