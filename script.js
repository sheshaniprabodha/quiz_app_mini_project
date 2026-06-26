const question = [
  {
    question: "What does SDLC stand for?",
    answers: [
      { text: "Software Development Life Cycle", correct: true },
      { text: "System Design Logic Control", correct: false },
      { text: "Software Data Link Connection", correct: false },
      { text: "System Development Learning Course", correct: false },
    ],
  },
  {
    question: "Which model follows a sequential development process?",
    answers: [
      { text: "Agile Model", correct: false },
      { text: "Spiral Model", correct: false },
      { text: "Prototype Model", correct: false },
      { text: "Waterfall Model", correct: true },
    ],
  },
  {
    question: "What is the main purpose of software testing?",
    answers: [
      { text: "To increase file size", correct: false },
      { text: "To create source code", correct: false },
      { text: "To find defects and errors", correct: true },
      { text: "To design databases", correct: false },
    ],
  },
  {
    question: "Which document describes software requirements?",
    answers: [
      { text: "Test Case", correct: false },
      { text: "SRS Document", correct: true },
      { text: "Source Code", correct: false },
      { text: "User Manual", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = question[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + "." + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${question.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < question.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < question.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
