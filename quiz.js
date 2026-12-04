"use strict";

/* ---------- Data ---------- */
const questions = [
  {
    question: "Which keyword declares a block-scoped variable that can be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: "let",
  },
  {
    question: "What does typeof null return in JavaScript?",
    options: ["null", "undefined", "object", "number"],
    answer: "object",
  },
  {
    question: "Which array method creates a new array with the elements that pass a test?",
    options: ["map()", "forEach()", "filter()", "reduce()"],
    answer: "filter()",
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "What is the result of '5' + 3 in JavaScript?",
    options: ["8", "53", "NaN", "Error"],
    answer: "53",
  },
  {
    question: "Which operator checks both value AND type equality?",
    options: ["==", "=", "===", "!="],
    answer: "===",
  },
  {
    question: "Which method selects an element by its id?",
    options: [
      "document.querySelectorAll()",
      "document.getElementById()",
      "document.getElementsByTagName()",
      "document.createElement()",
    ],
    answer: "document.getElementById()",
  },
  {
    question: "Which method attaches an event handler to an element?",
    options: ["addEventListener()", "appendChild()", "setAttribute()", "dispatchEvent()"],
    answer: "addEventListener()",
  },
];

/* ---------- State ---------- */
let currentIndex = 0;
let score = 0;
let answered = false;

const container = document.getElementById("quiz-container");

/* ---------- Helpers ---------- */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function getFeedbackMessage(finalScore, total) {
  const ratio = finalScore / total;
  if (ratio === 1) return "Perfect score! You're a JavaScript star!";
  if (ratio >= 0.75) return "Great job! You know your JavaScript well.";
  if (ratio >= 0.5) return "Good effort! A little more practice and you'll ace it.";
  return "Keep learning! Review the basics and try again.";
}

/* ---------- Rendering ---------- */
function renderQuestion() {
  answered = false;
  const current = questions[currentIndex];

  const progress = createEl("div", "progress");
  progress.append(
    createEl("span", "", `Question ${currentIndex + 1} of ${questions.length}`),
    createEl("span", "", `Score: ${score}`)
  );

  const bar = createEl("div", "progress-bar");
  const fill = createEl("div", "progress-fill");
  fill.style.width = `${(currentIndex / questions.length) * 100}%`;
  bar.appendChild(fill);

  const text = createEl("h2", "question-text", current.question);

  const optionsBox = createEl("div", "options");
  current.options.forEach((option) => {
    const btn = createEl("button", "option-btn", option);
    btn.type = "button";
    btn.addEventListener("click", () => handleAnswer(btn, option));
    optionsBox.appendChild(btn);
  });

  const feedback = createEl("p", "feedback");
  feedback.id = "feedback";

  const nextBtn = createEl(
    "button",
    "btn",
    currentIndex === questions.length - 1 ? "Show Result" : "Next Question"
  );
  nextBtn.id = "next-btn";
  nextBtn.type = "button";
  nextBtn.disabled = true; // disabled until an option is selected
  nextBtn.addEventListener("click", handleNext);

  container.replaceChildren(progress, bar, text, optionsBox, feedback, nextBtn);
}

function renderResult() {
  const total = questions.length;
  const box = createEl("div", "result");
  box.appendChild(createEl("h2", "", "Quiz Complete!"));
  box.appendChild(createEl("p", "score", `You scored ${score} out of ${total}`));
  box.appendChild(createEl("p", "message", getFeedbackMessage(score, total)));

  const restartBtn = createEl("button", "btn", "Restart Quiz");
  restartBtn.id = "restart-btn";
  restartBtn.type = "button";
  restartBtn.addEventListener("click", restartQuiz);
  box.appendChild(restartBtn);

  container.replaceChildren(box);
}

/* ---------- Event handlers ---------- */
function handleAnswer(selectedBtn, selectedOption) {
  if (answered) return;
  answered = true;

  const correctAnswer = questions[currentIndex].answer;
  const feedback = document.getElementById("feedback");
  const buttons = container.querySelectorAll(".option-btn");

  if (selectedOption === correctAnswer) {
    score++;
    selectedBtn.classList.add("correct");
    feedback.textContent = "Correct!";
    feedback.className = "feedback correct";
  } else {
    selectedBtn.classList.add("wrong");
    // reveal the correct answer
    buttons.forEach((btn) => {
      if (btn.textContent === correctAnswer) btn.classList.add("correct");
    });
    feedback.textContent = `Wrong! The correct answer is: ${correctAnswer}`;
    feedback.className = "feedback wrong";
  }

  buttons.forEach((btn) => (btn.disabled = true));
  document.getElementById("next-btn").disabled = false;
  container.querySelector(".progress span:last-child").textContent = `Score: ${score}`;
}

function handleNext() {
  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    renderResult();
  }
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

/* ---------- Start ---------- */
renderQuestion();
