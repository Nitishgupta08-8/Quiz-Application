// =====================================================
// 1. QUESTIONS
// Har question ek object hai:
//   question -> sawal ka text
//   options  -> 4 options ki list
//   answer   -> sahi option ka number (0 se shuru hota hai)
// Aap yahan apne naye questions add kar sakte ho.
// =====================================================
const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
    answer: 0
  },
  {
    question: "Which language is used to style a web page?",
    options: ["HTML", "CSS", "Python", "SQL"],
    answer: 1
  },
  {
    question: "Which HTML tag is used for the biggest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: 2
  },
  {
    question: "Which CSS property changes the text color?",
    options: ["font-style", "text-align", "background", "color"],
    answer: 3
  },
  {
    question: "Which tag is used to create a link?",
    options: ["<a>", "<link>", "<p>", "<img>"],
    answer: 0
  },
  {
    question: "Which language makes a web page interactive?",
    options: ["CSS", "JavaScript", "XML", "Markdown"],
    answer: 1
  },
  {
    question: "Which tag is used to show an image?",
    options: ["<picture>", "<image>", "<img>", "<src>"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets"],
    answer: 3
  }
];

// Total time in seconds (120 = 2 minutes)
const TOTAL_TIME = 120;

// =====================================================
// 2. HTML ELEMENTS (jinhe JavaScript se control karna hai)
// getElementById se hum HTML ke id se element pakadte hain
// =====================================================
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionCount = document.getElementById("question-count");
const timerBox = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");

// =====================================================
// 3. VARIABLES (quiz ki current halat yaad rakhne ke liye)
// =====================================================
let quizQuestions = [];     // shuffle kiye hue questions
let currentIndex = 0;       // abhi kaun sa question chal raha hai
let selectedAnswers = [];   // user ne har question mein kya chuna
let timeLeft = TOTAL_TIME;  // bacha hua time
let timerId = null;         // timer ki id (rokne ke kaam aati hai)
let quizFinished = false;   // quiz khatam hua ya nahi

// =====================================================
// 4. QUESTIONS KO RANDOM ORDER MEIN LAGANA (FR-4)
// Yeh function list ko mix (shuffle) kar deta hai
// =====================================================
function shuffleArray(list) {
  const copy = list.slice();  // original list ki copy
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

// =====================================================
// 5. QUIZ START KARNA (FR-1)
// =====================================================
function startQuiz() {
  quizQuestions = shuffleArray(questions);
  currentIndex = 0;
  selectedAnswers = [];
  timeLeft = TOTAL_TIME;
  quizFinished = false;

  // Har question ke liye shuru mein "kuch select nahi kiya" (null)
  for (let i = 0; i < quizQuestions.length; i++) {
    selectedAnswers.push(null);
  }

  // Screens badalna
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  showQuestion();
  startTimer();
}

// =====================================================
// 6. QUESTION DIKHANA (FR-2)
// =====================================================
function showQuestion() {
  const q = quizQuestions[currentIndex];

  questionCount.textContent = "Question " + (currentIndex + 1) + " of " + quizQuestions.length;
  questionText.textContent = q.question;

  // Purane options hatao
  optionsBox.innerHTML = "";

  // Naye options banao
  for (let i = 0; i < q.options.length; i++) {
    const button = document.createElement("button");
    button.textContent = q.options[i];
    button.className = "option";

    // Click hone par selectAnswer chalega (FR-3)
    button.onclick = function () {
      selectAnswer(i);
    };

    optionsBox.appendChild(button);
  }

  // Aakhri question par button ka naam "Finish Quiz" ho jaye
  if (currentIndex === quizQuestions.length - 1) {
    nextBtn.textContent = "Finish Quiz";
  } else {
    nextBtn.textContent = "Next";
  }
}

// =====================================================
// 7. ANSWER SELECT KARNA (FR-3)
// =====================================================
function selectAnswer(optionNumber) {
  selectedAnswers[currentIndex] = optionNumber;

  // Sabhi options se "selected" hatao, phir sirf chune hue par lagao
  const allOptions = optionsBox.children;
  for (let i = 0; i < allOptions.length; i++) {
    allOptions[i].classList.remove("selected");
  }
  allOptions[optionNumber].classList.add("selected");
}

// =====================================================
// 8. NEXT BUTTON (agla question ya quiz khatam)
// =====================================================
function goNext() {
  if (currentIndex < quizQuestions.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    finishQuiz();   // FR-9
  }
}

// =====================================================
// 9. TIMER (FR-5 aur FR-6)
// =====================================================
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  // padStart se 5 ki jagah 05 dikhta hai
  return String(min).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}

function updateTimerDisplay() {
  timerBox.textContent = "Time left: " + formatTime(timeLeft);

  // Aakhri 30 second mein laal rang
  if (timeLeft <= 30) {
    timerBox.classList.add("warning");
  } else {
    timerBox.classList.remove("warning");
  }
}

function startTimer() {
  updateTimerDisplay();
  clearInterval(timerId);   // purana timer ho to rok do

  // Har 1000 millisecond (1 second) mein yeh function chalta hai
  timerId = setInterval(function () {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      finishQuiz();   // time khatam -> quiz apne aap khatam
    }
  }, 1000);
}

// =====================================================
// 10. QUIZ KHATAM KARNA AUR SCORE NIKALNA (FR-7, FR-8)
// =====================================================
function finishQuiz() {
  if (quizFinished) {
    return;   // agar pehle hi khatam ho chuka hai to dobara na chalao
  }
  quizFinished = true;
  clearInterval(timerId);

  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    if (selectedAnswers[i] === null) {
      skipped++;
    } else if (selectedAnswers[i] === quizQuestions[i].answer) {
      correct++;
    } else {
      wrong++;
    }
  }

  const total = quizQuestions.length;
  const percentage = Math.round((correct / total) * 100);

  // Result ko page par likhna
  document.getElementById("score").textContent = correct + " / " + total;
  document.getElementById("correct-count").textContent = correct;
  document.getElementById("wrong-count").textContent = wrong;
  document.getElementById("skipped-count").textContent = skipped;
  document.getElementById("percentage").textContent = percentage + "%";

  // Score ke hisaab se message
  let message = "";
  if (percentage >= 80) {
    message = "Excellent work!";
  } else if (percentage >= 50) {
    message = "Good job! Keep practicing.";
  } else {
    message = "Don't give up. Try again!";
  }
  document.getElementById("message").textContent = message;

  // Result screen dikhao
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
}

// =====================================================
// 11. BUTTONS KO FUNCTIONS SE JODNA
// =====================================================
startBtn.onclick = startQuiz;
nextBtn.onclick = goNext;
restartBtn.onclick = startQuiz;   // Try Again = naya shuffle + naya timer
