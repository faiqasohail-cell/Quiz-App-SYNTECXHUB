const quizData = [
  {
    question: "What is the main purpose of HTML?",
    options: [
      "Style web pages",
      "Structure web content",
      "Make pages interactive",
      "Store data"
    ],
    answer: 1
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "Java", "CSS", "Python"],
    answer: 2
  },
  {
    question: "Which language adds interactivity?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
      "Computer Style Sheets"
    ],
    answer: 1
  },
  {
    question: "Which tag is used to add JavaScript?",
    options: ["<js>", "<javascript>", "<script>", "<link>"],
    answer: 2
  },
  {
    question: "What does DOM mean?",
    options: [
      "Data Object Model",
      "Document Object Model",
      "Design Object Model",
      "Digital Object Method"
    ],
    answer: 1
  },
  {
    question: "Which CSS layout is best for responsiveness?",
    options: ["Float", "Flexbox", "Z-index", "Overflow"],
    answer: 1
  },
  {
    question: "Which event triggers on click?",
    options: ["onhover", "onchange", "onclick", "onsubmit"],
    answer: 2
  },
  {
    question: "Which method selects element by ID?",
    options: [
      "getElementById()",
      "querySelectorAll()",
      "getElementsByClass()",
      "selectById()"
    ],
    answer: 0
  },
  {
    question: "Which tool is used to debug frontend code?",
    options: ["Git", "Node.js", "Browser DevTools", "Figma"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
const passPercentage = 60;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const quizEl = document.getElementById("quiz");

const timer = setInterval(() => {
  timeLeft--;
  timerEl.textContent = `Time Left: ${timeLeft}s`;

  if (timeLeft <= 0) {
    clearInterval(timer);
    showResult();
  }
}, 1000);

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}. ${q.question}`;

  optionsEl.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if (selected === quizData[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    clearInterval(timer);
    showResult();
  }
}

function showResult() {
  const percentage = Math.round((score / quizData.length) * 100);
  const status = percentage >= passPercentage ? "PASS ✅" : "FAIL ❌";

  quizEl.innerHTML = `
    <h2>Quiz Completed</h2>
    <p>Score: ${score} / ${quizData.length}</p>
    <p>Percentage: ${percentage}%</p>
    <h3>Status: ${status}</h3>
    <button onclick="location.reload()">Restart Quiz</button>
  `;
}

loadQuestion();
