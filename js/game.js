const questions = [
  {
    question: "Rats laugh when you tickle them.",
    answer: true,
    explanation: "True. Rats emit ultrasonic chirps when tickled.",
  },
  {
    question: "Rats can chew through concrete.",
    answer: false,
    explanation: "False. They can chew through many materials, but concrete is not one of them.",
  },
  {
    question: "Rats dream about what they did during the day.",
    answer: true,
    explanation: "True. Their brains replay experiences during sleep.",
  },
  {
    question: "Rats are completely blind.",
    answer: false,
    explanation: "False. Their eyesight is weak, but they are not blind.",
  },
  {
    question: "A group of rats is called a mischief.",
    answer: true,
    explanation: "True. A group of rats can be called a mischief.",
  },
  {
    question: "Rats can feel empathy and help each other.",
    answer: true,
    explanation: "True. Studies suggest rats show empathy and social cooperation.",
  },
  {
    question: "Rats are naturally dirty animals.",
    answer: false,
    explanation: "False. Rats groom themselves frequently.",
  },
  {
    question: "Rats can learn their names and come when called.",
    answer: true,
    explanation: "True. Pet rats can learn names and respond to cues.",
  },
  {
    question: "Rats were the main cause of the Black Death.",
    answer: false,
    explanation: "False. Fleas carried the bacterium that spread the plague.",
  },
  {
    question: "Wild rats usually have only one partner for life.",
    answer: false,
    explanation: "False. Wild rats mate with multiple partners.",
  },
];

const questionText = document.getElementById("question-text");
const scoreText = document.getElementById("score");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const trueBtn = document.getElementById("true-btn");
const falseBtn = document.getElementById("false-btn");
const feedbackArea = document.getElementById("feedback-area");
const nextBtn = document.getElementById("next-btn");
const resultModal = document.getElementById("result-modal");
const resultScore = document.getElementById("result-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;
let answered = false;

function updateProgress() {
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;
  progressFill.style.width = `${progressPercent}%`;
  questionCounter.textContent = `${currentQuestion + 1} / ${questions.length}`;
  scoreText.textContent = score;
}

function renderQuestion() {
  const current = questions[currentQuestion];
  questionText.textContent = current.question;
  feedbackArea.textContent = "";
  feedbackArea.className = "feedback-area";
  nextBtn.hidden = true;
  answered = false;
  updateProgress();
}

function handleAnswer(userAnswer) {
  if (answered) return;

  answered = true;
  const current = questions[currentQuestion];
  const isCorrect = userAnswer === current.answer;

  if (isCorrect) {
    score += 1;
    feedbackArea.textContent = `Correct. ${current.explanation}`;
    feedbackArea.classList.add("correct");
  } else {
    feedbackArea.textContent = `Not quite. ${current.explanation}`;
    feedbackArea.classList.add("wrong");
  }

  scoreText.textContent = score;
  nextBtn.hidden = false;
}

function showResult() {
  resultScore.textContent = `You scored ${score} out of ${questions.length}`;

  if (score <= 3) {
    resultMessage.textContent = "Suspicious behavior detected. You are not yet a rat sympathizer.";
  } else if (score <= 7) {
    resultMessage.textContent = "The propaganda is working. You are becoming rat-curious.";
  } else {
    resultMessage.textContent = "Welcome to the movement. You are a certified rat advocate.";
  }

  resultModal.classList.remove("hidden");
}

function goToNextQuestion() {
  currentQuestion += 1;

  if (currentQuestion < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  resultModal.classList.add("hidden");
  renderQuestion();
}

if (questionText && scoreText && questionCounter && progressFill && trueBtn && falseBtn && feedbackArea && nextBtn && resultModal && resultScore && resultMessage && restartBtn) {
  trueBtn.addEventListener("click", () => handleAnswer(true));
  falseBtn.addEventListener("click", () => handleAnswer(false));
  nextBtn.addEventListener("click", goToNextQuestion);
  restartBtn.addEventListener("click", restartQuiz);

  renderQuestion();
}
