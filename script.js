// Quiz Questions
const quizData = [
  {
    question: "Which language runs in a web browser?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d"
  },
  {
    question: "What does CSS stand for?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Cascading Simple Sheets",
    d: "Cars SUVs Sailboats",
    correct: "b"
  },
  {
    question: "HTML stands for?",
    a: "Hyper Text Markup Language",
    b: "High Text Machine Language",
    c: "Hyper Tabular Markup Language",
    d: "None of these",
    correct: "a"
  }
];

let currentQuiz = 0;
let score = 0;
let selectedAnswer = null;

// DOM Elements
const questionEl = document.getElementById("question");
const aBtn = document.getElementById("a");
const bBtn = document.getElementById("b");
const cBtn = document.getElementById("c");
const dBtn = document.getElementById("d");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const quizEl = document.getElementById("quiz");

// Load first question
loadQuiz();

function loadQuiz() {
  const currentData = quizData[currentQuiz];
  questionEl.textContent = currentData.question;
  aBtn.textContent = currentData.a;
  bBtn.textContent = currentData.b;
  cBtn.textContent = currentData.c;
  dBtn.textContent = currentData.d;
  nextBtn.style.display = "none";
  selectedAnswer = null;
}

function selectAnswer(answer) {
  selectedAnswer = answer;
  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  if (selectedAnswer === quizData[currentQuiz].correct) {
    score++;
  }

  currentQuiz++;

  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    showResult();
  }
}

function showResult() {
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
  currentQuiz = 0;
  score = 0;
  resultEl.classList.add("hidden");
  quizEl.classList.remove("hidden");
  loadQuiz();
}
