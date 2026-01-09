// QUIZ QUESTIONS
const quizData = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    options: ["Central Style Sheets", "Cascading Style Sheets", "Colorful Style Syntax", "Creative Style System"],
    correct: "Cascading Style Sheets"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HyperText Marketing Language", "Hyper Tool Multi Language"],
    correct: "HyperText Markup Language"
  },
  {
    question: "Which of the following is correct about JavaScript?",
    options: ["JavaScript is an Object-Based language", "JavaScript is Assembly-language", "JavaScript is an Object-Oriented language", "JavaScript is a High-level language"],
    correct: "JavaScript is an Object-Based language"
  }
];

// DOM ELEMENTS
const authSection = document.getElementById("auth-section");
const quizSection = document.getElementById("quiz-section");
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const logoutBtn = document.getElementById("logoutBtn");
const restartBtn = document.getElementById("restartBtn");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const authMsg = document.getElementById("authMsg");
const userDisplay = document.getElementById("userDisplay");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const resultEl = document.getElementById("result");

let currentUser = null;
let currentQuestion = 0;
let score = 0;

// USER AUTH LOGIC 
function saveUser(username, password)
{
  const users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username])
    {
    authMsg.textContent = "User already exists!";
    return false;
    }
  users[username] = { password, highScore: 0 };
  localStorage.setItem("users", JSON.stringify(users));
  authMsg.textContent = "Signup successful! Please login.";
  return true;
}

function loginUser(username, password)
{
  const users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[username] && users[username].password === password)
    {
    currentUser = username;
    localStorage.setItem("loggedInUser", username);
    startQuiz();
    }
    else
    {
    authMsg.textContent = "Invalid credentials!";
    }
}

function logoutUser()
{
  localStorage.removeItem("loggedInUser");
  quizSection.classList.add("hidden");
  authSection.classList.remove("hidden");
}
loginBtn.addEventListener("click", () =>
{
    loginUser(usernameInput.value.trim(), passwordInput.value.trim());
});
signupBtn.addEventListener("click", () =>
{
  saveUser(usernameInput.value.trim(), passwordInput.value.trim());
});
logoutBtn.addEventListener("click", logoutUser);

// QUIZ LOGIC
function startQuiz()
{
  authSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  resultEl.classList.add("hidden");
  currentQuestion = 0;
  score = 0;
  userDisplay.textContent = currentUser;
  loadQuestion();
}

function loadQuestion()
{
  const quizQuestion = quizData[currentQuestion];
  questionEl.textContent = quizQuestion.question;
  optionsEl.innerHTML = "";
  quizQuestion.options.forEach(option =>
    {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(option));
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(answer)
{
  const correct = quizData[currentQuestion].correct;
  if (answer === correct) score++;
  nextQuestion();
}

function nextQuestion()
{
  currentQuestion++;
  if (currentQuestion < quizData.length)
    {
    loadQuestion();
    }
    else
    {
    endQuiz();
  }
}

nextBtn.addEventListener("click", nextQuestion);

function endQuiz()
{
  resultEl.classList.remove("hidden");
  questionEl.textContent = "";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";

  const users = JSON.parse(localStorage.getItem("users"));
  const user = users[currentUser];
  if (score > user.highScore) user.highScore = score;
  users[currentUser] = user;
  localStorage.setItem("users", JSON.stringify(users));

  scoreEl.textContent = score;
  highScoreEl.textContent = user.highScore;
}

restartBtn.addEventListener("click", () =>
    {
  nextBtn.style.display = "block";
  startQuiz();
});

// AUTO LOGIN IF SESSION EXISTS
window.onload = () =>
{
  const savedUser = localStorage.getItem("loggedInUser");
  if (savedUser)
    {
    currentUser = savedUser;
    startQuiz();
    }
};