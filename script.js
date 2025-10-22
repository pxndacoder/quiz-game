// DOM ELEMENTS
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress-bar");

// QUIZ DATA
const quizQuestions = [
  {
    question: "What is the capital of Jamaica?",
    answers: [
      { text: "Montego Bay", correct: false },
      { text: "Portmore", correct: false },
      { text: "Kingston", correct: true },
      { text: "Ocho Rios", correct: false },
    ],
  },
  {
    question:
      "Which Jamaican sprinter is known as the fastest man in the world?",
    answers: [
      { text: "Asafa Powell", correct: false },
      { text: "Usain Bolt", correct: true },
      { text: "Yohan Blake", correct: false },
      { text: "Justin Gatlin", correct: false },
    ],
  },
  {
    question: "In what year did Jamaica gain independence from Britain?",
    answers: [
      { text: "1945", correct: false },
      { text: "1962", correct: true },
      { text: "1975", correct: false },
      { text: "1980", correct: false },
    ],
  },
  {
    question: "Which music genre originated in Jamaica?",
    answers: [
      { text: "Reggae", correct: true },
      { text: "Hip Hop", correct: false },
      { text: "Salsa", correct: false },
      { text: "Afrobeat", correct: false },
    ],
  },
  {
    question: "What is the national motto of Jamaica?",
    answers: [
      { text: "Out of Many, One People", correct: true },
      { text: "One Love, One Heart", correct: false },
      { text: "Together We Stand", correct: false },
      { text: "Strength in Unity", correct: false },
    ],
  },
];

// QUIZ STATE VARIABLES
let currentQuestionIndex = 0;
let score = 0; 
let answersDisabled = false;

// INITIAL SETUP
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;
scoreSpan.textContent = score;

// EVENT LISTENERS
startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0; 
  scoreSpan.textContent = score;

  startScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  // Update progress bar width
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  // Display question text
  questionText.textContent = currentQuestion.question;

  // Clear previous answers
  answersContainer.innerHTML = "";

  // Create answer buttons
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;

  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++; 
    scoreSpan.textContent = score;
  } else {
    selectedButton.classList.add("wrong");
    // Highlight the correct one too
    const correctButton = Array.from(answersContainer.children).find(
      (btn) => btn.dataset.correct === "true"
    );
    if (correctButton) correctButton.classList.add("correct");
  }

  // Delay longer if wrong so player can see red
  const delay = isCorrect ? 1000 : 2000;

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, delay);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score; 

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect Score! Excellent work!";
  } else if (percentage >= 80) {
    resultMessage.textContent =
      "Great job! You have a strong knowledge of Jamaica.";
  } else if (percentage >= 50) {
    resultMessage.textContent =
      "Good effort! You have a decent understanding of Jamaica.";
  } else {
    resultMessage.textContent =
      "Keep trying! Brush up on your knowledge of Jamaica.";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
  score = 0; 
  scoreSpan.textContent = score;
}
