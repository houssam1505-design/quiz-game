const questions = [
  {
    q: "What is the correct way to add an image in HTML?",
    code: `<span class="comment">&lt;!-- Which line is correct? --&gt;</span>\n<span class="comment">1.</span> <span class="tag">&lt;img</span> <span class="attr">href</span>=<span class="string">"image.jpg"</span> <span class="attr">alt</span>=<span class="string">"My Image"</span><span class="tag">&gt;</span>\n<span class="comment">2.</span> <span class="tag">&lt;image</span> <span class="attr">src</span>=<span class="string">"image.jpg"</span> <span class="attr">alt</span>=<span class="string">"My Image"</span><span class="tag">&gt;</span>\n<span class="comment">3.</span> <span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="string">"image.jpg"</span> <span class="attr">alt</span>=<span class="string">"My Image"</span><span class="tag">&gt;</span>\n<span class="comment">4.</span> <span class="tag">&lt;pic</span> <span class="attr">src</span>=<span class="string">"image.jpg"</span> <span class="attr">alt</span>=<span class="string">"My Image"</span><span class="tag">&gt;</span>`,
    options: ["Line 1", "Line 2", "Line 3", "Line 4"],
    answer: 2
  },
  {
    q: "Which built-in HTML element is used to define a footer for a document or section?",
    code: `<span class="comment">&lt;!-- Example context --&gt;</span>\n<span class="tag">&lt;body&gt;</span>\n  <span class="tag">&lt;header&gt;</span>...<span class="tag">&lt;/header&gt;</span>\n  <span class="tag">&lt;main&gt;</span>...<span class="tag">&lt;/main&gt;</span>\n  <span class="comment">&lt;!-- What goes here? --&gt;</span>\n<span class="tag">&lt;/body&gt;</span>`,
    options: ["<bottom>", "<footer>", "<section>", "<div>"],
    answer: 1
  },
  {
    q: "How do you create a numbered list in HTML?",
    code: `<span class="comment">&lt;!-- We want: \n  1. Item 1\n  2. Item 2\n--&gt;</span>\n<span class="comment">&lt;!-- What tag wraps the items? --&gt;</span>`,
    options: ["<ol>", "<ul>", "<list>", "<dl>"],
    answer: 0
  },
  {
    q: "What is the correct HTML for making a drop-down list?",
    code: `<span class="comment">&lt;!-- Which tag creates the dropdown? --&gt;</span>\n<span class="tag">&lt;_____</span> <span class="attr">name</span>=<span class="string">"cars"</span><span class="tag">&gt;</span>\n  <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="string">"volvo"</span><span class="tag">&gt;</span>Volvo<span class="tag">&lt;/option&gt;</span>\n  <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="string">"saab"</span><span class="tag">&gt;</span>Saab<span class="tag">&lt;/option&gt;</span>\n<span class="tag">&lt;/_____&gt;</span>`,
    options: ["<input type=\"dropdown\">", "<list>", "<select>", "<datalist>"],
    answer: 2
  },
  {
    q: "Which tag is used to create a hyperlink?",
    code: `<span class="comment">&lt;!-- Which line is correct? --&gt;</span>\n<span class="comment">1.</span> <span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="string">"http://example.com"</span><span class="tag">&gt;</span>Example<span class="tag">&lt;/a&gt;</span>\n<span class="comment">2.</span> <span class="tag">&lt;link</span> <span class="attr">href</span>=<span class="string">"http://example.com"</span><span class="tag">&gt;</span>Example<span class="tag">&lt;/link&gt;</span>\n<span class="comment">3.</span> <span class="tag">&lt;href</span>=<span class="string">"http://example.com"</span><span class="tag">&gt;</span>Example<span class="tag">&lt;/href&gt;</span>\n<span class="comment">4.</span> <span class="tag">&lt;a&gt;</span>http://example.com<span class="tag">&lt;/a&gt;</span>`,
    options: ["Line 1", "Line 2", "Line 3", "Line 4"],
    answer: 0
  },
  {
    q: "What is the purpose of the <head> tag in HTML?",
    code: `<span class="tag">&lt;!DOCTYPE html&gt;</span>\n<span class="tag">&lt;html&gt;</span>\n  <span class="tag">&lt;head&gt;</span>\n    <span class="comment">&lt;!-- What generally goes here? --&gt;</span>\n  <span class="tag">&lt;/head&gt;</span>\n  <span class="tag">&lt;body&gt;</span>...<span class="tag">&lt;/body&gt;</span>\n<span class="tag">&lt;/html&gt;</span>`,
    options: ["Visible page content", "Meta-information and Title", "Main header of the site", "Navigation menu"],
    answer: 1
  },
  {
    q: "Which HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
    code: `<span class="comment">&lt;!-- Fill in the blank --&gt;</span>\n<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="string">"image.png"</span> <span class="attr">_____</span>=<span class="string">"Description"</span><span class="tag">&gt;</span>`,
    options: ["title", "alt", "src", "longdesc"],
    answer: 1
  },
  {
    q: "Which HTML element is used to specify a header for a document or section?",
    code: `<span class="comment">&lt;!-- Semantic HTML --&gt;</span>\n<span class="tag">&lt;body&gt;</span>\n  <span class="comment">&lt;!-- What tag should wrap the site title? --&gt;</span>\n  <span class="tag">&lt;h1&gt;</span>Welcome to My Website<span class="tag">&lt;/h1&gt;</span>\n<span class="tag">&lt;/body&gt;</span>`,
    options: ["<header>", "<section>", "<top>", "<head>"],
    answer: 0
  },
  {
    q: "What is the correct HTML element for playing video files?",
    code: `<span class="comment">&lt;!-- HTML5 Media Element --&gt;</span>\n<span class="tag">&lt;_____</span> <span class="attr">width</span>=<span class="string">"320"</span> <span class="attr">height</span>=<span class="string">"240"</span> <span class="attr">controls</span><span class="tag">&gt;</span>\n  <span class="tag">&lt;source</span> <span class="attr">src</span>=<span class="string">"movie.mp4"</span> <span class="attr">type</span>=<span class="string">"video/mp4"</span><span class="tag">&gt;</span>\n<span class="tag">&lt;/_____&gt;</span>`,
    options: ["<media>", "<movie>", "<video>", "<play>"],
    answer: 2
  },
  {
    q: "How can you open a link in a new tab or window?",
    code: `<span class="comment">&lt;!-- Which attribute achieves this? --&gt;</span>\n<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="string">"url"</span> <span class="attr">_____</span><span class="tag">&gt;</span>Click Here<span class="tag">&lt;/a&gt;</span>`,
    options: ["target=\"_new\"", "target=\"_blank\"", "new=\"tab\"", "window=\"new\""],
    answer: 1
  }
];

let currentQuestionIndex = 0;
let score = 0;
let canClick = true; 

const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const questionText = document.getElementById("question-text");
const codeSnippet = document.getElementById("code-snippet");
const codeContainer = document.getElementById("code-container");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress-bar");
const currentScoreEl = document.getElementById("current-score");
const finalScoreText = document.getElementById("final-score-text");
const performanceMessage = document.getElementById("performance-message");
const restartBtn = document.getElementById("restart-btn");

function initQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  canClick = true;
  updateScore();
  resultArea.classList.add("hidden");
  quizArea.classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  if (currentQuestionIndex >= questions.length) {
    showResults();
    return;
  }

  const currentQ = questions[currentQuestionIndex];
  
  questionText.textContent = `Question ${currentQuestionIndex + 1}: ${currentQ.q}`;
  
  if (currentQ.code) {
    codeSnippet.innerHTML = currentQ.code;
    codeContainer.style.display = "block";
  } else {
    codeContainer.style.display = "none";
  }

  optionsContainer.innerHTML = "";

  currentQ.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.addEventListener("click", () => handleAnswer(index, btn));
    optionsContainer.appendChild(btn);
  });

  const progress = (currentQuestionIndex / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
  
  canClick = true;
}

function handleAnswer(selectedIndex, btnElement) {
  if (!canClick) return;
  canClick = false;

  const currentQ = questions[currentQuestionIndex];
  const isCorrect = selectedIndex === currentQ.answer;

  if (isCorrect) {
    btnElement.classList.add("correct");
    score += 10;
    updateScore();
  } else {
    btnElement.classList.add("wrong");
    const allBtns = optionsContainer.querySelectorAll(".option-btn");
    if(allBtns[currentQ.answer]) {
        allBtns[currentQ.answer].classList.add("correct");
    }
  }

  setTimeout(() => {
    currentQuestionIndex++;
    loadQuestion();
  }, 1500);
}

function updateScore() {
  currentScoreEl.textContent = score;
}

function showResults() {
  quizArea.classList.add("hidden");
  resultArea.classList.remove("hidden");
  progressBar.style.width = "100%";

  const maxScore = questions.length * 10;
  finalScoreText.textContent = `${score} / ${maxScore}`;

  let msg = "";
  const percentage = score / maxScore;
  
  if (percentage === 1) {
    msg = "Amazing! You are an HTML pro! 🏆";
  } else if (percentage >= 0.7) {
    msg = "Great job! Your skills are excellent 👍";
  } else if (percentage >= 0.5) {
    msg = "Good result, but you can improve! 🚀";
  } else {
    msg = "Don't give up! Keep learning and coding 💻";
  }
  
  performanceMessage.textContent = msg;
}

restartBtn.addEventListener("click", initQuiz);

initQuiz();