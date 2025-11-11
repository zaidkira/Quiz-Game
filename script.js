// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const resultIcon = document.getElementById("result-icon");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const progressPercent = document.getElementById("progress-percent");
const timerElement = document.getElementById("timer");
const percentageElement = document.getElementById("percentage");

// Quiz Questions - Expanded to 10 questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
  {
    question: "Who painted the Mona Lisa?",
    answers: [
      { text: "Vincent van Gogh", correct: false },
      { text: "Pablo Picasso", correct: false },
      { text: "Leonardo da Vinci", correct: true },
      { text: "Michelangelo", correct: false },
    ],
  },
  {
    question: "What is the smallest prime number?",
    answers: [
      { text: "0", correct: false },
      { text: "1", correct: false },
      { text: "2", correct: true },
      { text: "3", correct: false },
    ],
  },
  {
    question: "Which gas do plants absorb from the atmosphere?",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Nitrogen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Hydrogen", correct: false },
    ],
  },
  {
    question: "What is the speed of light in vacuum?",
    answers: [
      { text: "300,000 km/s", correct: true },
      { text: "150,000 km/s", correct: false },
      { text: "450,000 km/s", correct: false },
      { text: "600,000 km/s", correct: false },
    ],
  },
  {
    question: "Which programming language is known as the 'language of the web'?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "JavaScript", correct: true },
      { text: "C++", correct: false },
    ],
  },
];

// Game State
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
let timerInterval = null;
let timeLeft = 30;

// Initialize
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

// Functions
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  timeLeft = 30;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  answersDisabled = false;
  timeLeft = 30;
  timerElement.textContent = timeLeft;
  timerElement.classList.remove("warning", "danger");

  // Clear previous timer
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  // Start timer
  timerInterval = setInterval(() => {
    timeLeft--;
    timerElement.textContent = timeLeft;

    // Visual warnings
    if (timeLeft <= 10) {
      timerElement.classList.add("danger");
    } else if (timeLeft <= 15) {
      timerElement.classList.add("warning");
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      handleTimeUp();
    }
  }, 1000);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  // Update progress
  const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = progress + "%";
  progressPercent.textContent = Math.round(progress);

  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = "";

  // Shuffle answers for variety
  const shuffledAnswers = [...currentQuestion.answers].sort(() => Math.random() - 0.5);

  shuffledAnswers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.dataset.correct = answer.correct;
    button.style.animationDelay = `${index * 0.1}s`;

    button.addEventListener("click", selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  if (answersDisabled) return;

  answersDisabled = true;
  clearInterval(timerInterval);

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Show correct/incorrect feedback
  Array.from(answersContainer.children).forEach((button) => {
    button.style.pointerEvents = "none";
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton && !isCorrect) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
    selectedButton.classList.add("correct");
  }

  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function handleTimeUp() {
  if (answersDisabled) return;

  answersDisabled = true;
  clearInterval(timerInterval);

  // Show correct answer
  Array.from(answersContainer.children).forEach((button) => {
    button.style.pointerEvents = "none";
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else {
      button.classList.add("disabled");
    }
  });

  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1500);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  const percentage = Math.round((score / quizQuestions.length) * 100);
  percentageElement.textContent = percentage + "%";

  // Set result message and icon based on performance
  if (percentage === 100) {
    resultIcon.textContent = "🏆";
    resultMessage.textContent = "Perfect Score! You're a genius!";
    resultMessage.className = "result-message perfect";
  } else if (percentage >= 80) {
    resultIcon.textContent = "🎉";
    resultMessage.textContent = "Excellent! You know your stuff!";
    resultMessage.className = "result-message excellent";
  } else if (percentage >= 60) {
    resultIcon.textContent = "👍";
    resultMessage.textContent = "Great job! Keep learning!";
    resultMessage.className = "result-message good";
  } else if (percentage >= 40) {
    resultIcon.textContent = "📚";
    resultMessage.textContent = "Good effort! Try again to improve!";
    resultMessage.className = "result-message fair";
  } else {
    resultIcon.textContent = "💪";
    resultMessage.textContent = "Keep studying! You'll get better!";
    resultMessage.className = "result-message improve";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz();
}
