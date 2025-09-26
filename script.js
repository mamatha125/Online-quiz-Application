const quizzes = {
  school: {
    title: "School Student Quiz",
    questions: [
      { q: "What is the SI unit of Force?", options: ["Newton", "Joule", "Pascal", "Watt"], answer: "Newton" },
      { q: "Which part of the plant performs photosynthesis?", options: ["Root", "Leaf", "Stem", "Flower"], answer: "Leaf" },
      { q: "Earth revolves around?", options: ["Moon", "Mars", "Sun", "Venus"], answer: "Sun" }
    ]
  },
  inter: {
    title: "Intermediate Student Quiz",
    questions: [
      { q: "Derivative of sin(x) is?", options: ["cos(x)", "-cos(x)", "-sin(x)", "tan(x)"], answer: "cos(x)" },
      { q: "What is Avogadro’s number?", options: ["6.022×10^23", "3.14", "9.8", "1.6×10^-19"], answer: "6.022×10^23" },
      { q: "Acceleration due to gravity on Earth?", options: ["9.8 m/s²", "8.9 m/s²", "10.2 m/s²", "12 m/s²"], answer: "9.8 m/s²" }
    ]
  },
  btech: {
    title: "B.Tech Student Quiz",
    questions: [
      { q: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], answer: "Queue" },
      { q: "Time complexity of binary search?", options: ["O(n)", "O(n²)", "O(log n)", "O(1)"], answer: "O(log n)" },
      { q: "If 12 men complete a work in 6 days, 6 men complete in?", options: ["3 days", "6 days", "12 days", "24 days"], answer: "12 days" }
    ]
  }
};

let currentQuiz = null;
let currentIndex = 0;
let score = 0;

function startQuiz(type) {
  currentQuiz = quizzes[type];
  currentIndex = 0;
  score = 0;

  document.querySelector(".card-grid").classList.add("hidden");
  document.getElementById("quizSection").classList.remove("hidden");
  document.getElementById("quizTitle").innerText = currentQuiz.title;

  showQuestion();
}

function showQuestion() {
  const qObj = currentQuiz.questions[currentIndex];
  const box = document.getElementById("questionBox");

  box.innerHTML = `
    <h3>${currentIndex + 1}. ${qObj.q}</h3>
    ${qObj.options.map(opt => `<div class="option" onclick="selectOption(this)">${opt}</div>`).join("")}
  `;

  document.getElementById("nextBtn").classList.add("hidden");
}

function selectOption(optionEl) {
  const selected = optionEl.innerText;
  const correct = currentQuiz.questions[currentIndex].answer;

  if (selected === correct) {
    optionEl.style.background = "#bbf7d0"; // green
    score++;
  } else {
    optionEl.style.background = "#fecaca"; // red
  }

  document.querySelectorAll(".option").forEach(opt => opt.style.pointerEvents = "none");
  document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < currentQuiz.questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

function endQuiz() {
  const box = document.getElementById("questionBox");
  box.innerHTML = `
    <h3>Quiz Completed!</h3>
    <p>Your Score: ${score} / ${currentQuiz.questions.length}</p>
  `;
  document.getElementById("nextBtn").classList.add("hidden");
  document.getElementById("restartBtn").classList.remove("hidden");
}

function restartQuiz() {
  document.querySelector(".card-grid").classList.remove("hidden");
  document.getElementById("quizSection").classList.add("hidden");
}
