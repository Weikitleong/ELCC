/*
 * quiz.js
 * CyberSafe Quiz - Cyber Safety for Early Learning
 * Author: Kit Leong (Weikitleong)
 * Description: Core quiz engine — handles state, navigation, scoring, and results.
 */

/* ── State ───────────────────────────────────────────────────────────────── */
let shuffledQuestions = [];   // randomised question order each session
let currentIndex    = 0;      // current question pointer
let userAnswers     = [];     // stores the user's selected answer per question
let score           = 0;      // running score
let quizStarted     = false;  // guard: prevent double-init

/* ── DOM helpers ─────────────────────────────────────────────────────────── */
const qs  = (sel) => document.querySelector(sel);
const qsa = (sel) => document.querySelectorAll(sel);

/* ── Initialise quiz ─────────────────────────────────────────────────────── */
/**
 * Called when the user clicks "Start Quiz" on the home page.
 * Shuffles questions, resets state, and renders the first question.
 */
function startQuiz() {
  shuffledQuestions = shuffleArray(questions);
  currentIndex      = 0;
  userAnswers       = new Array(shuffledQuestions.length).fill(null);
  score             = 0;
  quizStarted       = true;

  showScreen("quiz-screen");
  renderQuestion();
  updateProgressBar();
}

/* ── Screen management ───────────────────────────────────────────────────── */
/**
 * Hide all screens and show the requested one.
 * @param {string} id — the id of the screen div to show
 */
function showScreen(id) {
  qsa(".screen").forEach((s) => s.classList.remove("active"));
  const target = qs(`#${id}`);
  if (target) target.classList.add("active");
}

/* ── Render question ─────────────────────────────────────────────────────── */
/**
 * Renders the current question into the quiz screen.
 */
function renderQuestion() {
  const q   = shuffledQuestions[currentIndex];
  const num = currentIndex + 1;
  const total = shuffledQuestions.length;

  // Counter & type badge
  qs("#question-counter").textContent = `Question ${num} of ${total}`;
  qs("#question-type-badge").textContent = formatTypeBadge(q.type);
  qs("#question-type-badge").className  = `type-badge type-${q.type}`;

  // Question text
  qs("#question-text").textContent = q.question;

  // Options
  const optionsContainer = qs("#options-container");
  optionsContainer.innerHTML = "";

  const shuffledOptions =
    q.type === "true-false"
      ? q.options                  // keep True/False in order
      : shuffleArray(q.options);   // shuffle MCQ & fill-blank options

  shuffledOptions.forEach((option) => {
    const btn = document.createElement("button");
    btn.className    = "option-btn";
    btn.textContent  = option;
    btn.setAttribute("aria-label", `Answer option: ${option}`);

    // Restore previously selected answer (back-navigation support)
    if (userAnswers[currentIndex] === option) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", () => selectOption(btn, option));
    optionsContainer.appendChild(btn);
  });

  // Feedback box — hidden until an answer is selected
  qs("#feedback-box").classList.add("hidden");
  qs("#feedback-box").className = "feedback-box hidden";

  // Navigation buttons
  updateNavButtons();
}

/* ── Format type badge text ──────────────────────────────────────────────── */
function formatTypeBadge(type) {
  const map = {
    "multiple-choice": "Multiple Choice",
    "true-false":      "True / False",
    "fill-blank":      "Fill in the Blank"
  };
  return map[type] || type;
}

/* ── Option selection ────────────────────────────────────────────────────── */
/**
 * Handles the user selecting an answer option.
 * @param {HTMLElement} btn    — the clicked button
 * @param {string}      option — the option text
 */
function selectOption(btn, option) {
  // Deselect all options first
  qsa(".option-btn").forEach((b) => b.classList.remove("selected"));

  // Mark this one selected
  btn.classList.add("selected");

  // Record answer
  userAnswers[currentIndex] = option;

  // Show immediate feedback
  showFeedback(option);

  // Mark options correct / incorrect visually
  const correctAnswer = shuffledQuestions[currentIndex].answer;
  qsa(".option-btn").forEach((b) => {
    b.disabled = true;
    if (b.textContent === correctAnswer) {
      b.classList.add("correct");
    } else if (b.textContent === option && option !== correctAnswer) {
      b.classList.add("incorrect");
    }
  });

  updateNavButtons();
}

/* ── Feedback ────────────────────────────────────────────────────────────── */
/**
 * Displays the feedback box for the current question.
 * @param {string} selectedOption
 */
function showFeedback(selectedOption) {
  const q              = shuffledQuestions[currentIndex];
  const isCorrect      = selectedOption === q.answer;
  const feedbackBox    = qs("#feedback-box");
  const feedbackIcon   = qs("#feedback-icon");
  const feedbackTitle  = qs("#feedback-title");
  const feedbackText   = qs("#feedback-text");

  feedbackBox.classList.remove("hidden", "feedback-correct", "feedback-incorrect");
  feedbackBox.classList.add(isCorrect ? "feedback-correct" : "feedback-incorrect");

  feedbackIcon.textContent  = isCorrect ? "✓" : "✗";
  feedbackTitle.textContent = isCorrect ? "Correct!" : "Not quite!";
  feedbackText.textContent  = q.explanation;
}

/* ── Navigation ──────────────────────────────────────────────────────────── */
/**
 * Move to the previous question.
 */
function prevQuestion() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    updateProgressBar();
  }
}

/**
 * Move to the next question, or submit if on the last question.
 */
function nextQuestion() {
  if (currentIndex < shuffledQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
    updateProgressBar();
  } else {
    submitQuiz();
  }
}

/**
 * Update the Previous / Next / Submit button states.
 */
function updateNavButtons() {
  const prevBtn   = qs("#btn-prev");
  const nextBtn   = qs("#btn-next");
  const answered  = userAnswers[currentIndex] !== null;
  const isLast    = currentIndex === shuffledQuestions.length - 1;

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = !answered;
  nextBtn.textContent = isLast ? "Submit Quiz" : "Next →";
  nextBtn.setAttribute("aria-label", isLast ? "Submit quiz" : "Next question");
}

/* ── Progress bar ────────────────────────────────────────────────────────── */
/**
 * Updates the visual progress bar and answered-count indicator.
 */
function updateProgressBar() {
  const answered     = userAnswers.filter((a) => a !== null).length;
  const total        = shuffledQuestions.length;
  const pct          = Math.round((answered / total) * 100);

  qs("#progress-fill").style.width = `${pct}%`;
  qs("#progress-fill").setAttribute("aria-valuenow", pct);
  qs("#progress-label").textContent = `${answered} / ${total} answered`;
}

/* ── Submit & calculate score ────────────────────────────────────────────── */
/**
 * Calculates the final score and transitions to the results screen.
 */
function submitQuiz() {
  score = 0;
  shuffledQuestions.forEach((q, i) => {
    if (userAnswers[i] === q.answer) score++;
  });
  showResults();
}

/* ── Results screen ──────────────────────────────────────────────────────── */
/**
 * Renders the results screen with score, grade, and per-question review.
 */
function showResults() {
  showScreen("results-screen");

  const total   = shuffledQuestions.length;
  const pct     = Math.round((score / total) * 100);
  const grade   = getGrade(pct);

  // Score display
  qs("#final-score").textContent      = `${score} / ${total}`;
  qs("#final-percentage").textContent = `${pct}%`;
  qs("#final-grade").textContent      = grade.label;
  qs("#final-grade").className        = `grade-badge grade-${grade.cls}`;
  qs("#result-message").textContent   = grade.message;

  // Score ring animation
  const ring = qs("#score-ring-fill");
  if (ring) {
    const circumference = 2 * Math.PI * 54; // r=54
    const offset        = circumference - (pct / 100) * circumference;
    ring.style.strokeDasharray  = circumference;
    ring.style.strokeDashoffset = circumference; // start empty
    setTimeout(() => {
      ring.style.transition      = "stroke-dashoffset 1.2s ease";
      ring.style.strokeDashoffset = offset;
    }, 200);
  }

  // Per-question review
  const reviewContainer = qs("#review-container");
  reviewContainer.innerHTML = "";

  shuffledQuestions.forEach((q, i) => {
    const userAns   = userAnswers[i];
    const isCorrect = userAns === q.answer;
    const card      = document.createElement("div");
    card.className  = `review-card ${isCorrect ? "review-correct" : "review-incorrect"}`;

    card.innerHTML = `
      <div class="review-header">
        <span class="review-num">Q${i + 1}</span>
        <span class="review-type">${formatTypeBadge(q.type)}</span>
        <span class="review-result-icon">${isCorrect ? "✓" : "✗"}</span>
      </div>
      <p class="review-question">${q.question}</p>
      <p class="review-your-answer ${isCorrect ? "answer-correct" : "answer-wrong"}">
        Your answer: <strong>${userAns || "Not answered"}</strong>
      </p>
      ${!isCorrect ? `<p class="review-correct-answer">Correct answer: <strong>${q.answer}</strong></p>` : ""}
      <p class="review-explanation">${q.explanation}</p>
    `;
    reviewContainer.appendChild(card);
  });
}

/* ── Grade helper ────────────────────────────────────────────────────────── */
/**
 * Returns a grade object based on percentage score.
 * @param {number} pct
 * @returns {{ label: string, cls: string, message: string }}
 */
function getGrade(pct) {
  if (pct >= 90) return { label: "A+", cls: "a",  message: "Outstanding! You're a cyber safety champion. 🛡️" };
  if (pct >= 80) return { label: "A",  cls: "a",  message: "Excellent work! Strong security knowledge. 🔐" };
  if (pct >= 70) return { label: "B",  cls: "b",  message: "Good job! A few areas to review. 💪" };
  if (pct >= 60) return { label: "C",  cls: "c",  message: "Passing grade. Keep studying the fundamentals! 📚" };
  if (pct >= 50) return { label: "D",  cls: "d",  message: "Nearly there — revisit the key concepts. 🔄" };
  return               { label: "F",  cls: "f",  message: "Keep at it! Cyber safety takes practice. 🚀" };
}

/* ── Restart ─────────────────────────────────────────────────────────────── */
/**
 * Resets quiz state and returns to the home screen.
 */
function restartQuiz() {
  quizStarted   = false;
  currentIndex  = 0;
  userAnswers   = [];
  score         = 0;
  showScreen("home-screen");
}

/* ── How To page navigation ──────────────────────────────────────────────── */
function showHowTo() {
  showScreen("howto-screen");
}

function backToHome() {
  showScreen("home-screen");
}

/* ── Init on DOMContentLoaded ────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  showScreen("home-screen");

  // Wire up buttons safely
  const wireClick = (id, fn) => {
    const el = qs(`#${id}`);
    if (el) el.addEventListener("click", fn);
  };

  wireClick("btn-start",   startQuiz);
  wireClick("btn-howto",   showHowTo);
  wireClick("btn-back",    backToHome);
  wireClick("btn-prev",    prevQuestion);
  wireClick("btn-next",    nextQuestion);
  wireClick("btn-restart", restartQuiz);
  wireClick("btn-restart-bottom", restartQuiz);
});
