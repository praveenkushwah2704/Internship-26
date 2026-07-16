const questions = [
  {
    question: "Which CSS feature is mainly used to make pages adapt to screen sizes?",
    options: ["Media queries", "Text shadows", "Inline styles", "Fixed widths"],
    answer: "Media queries"
  },
  {
    question: "Which JavaScript method is commonly used to fetch API data?",
    options: ["fetch()", "querySelectorAll()", "push()", "toUpperCase()"],
    answer: "fetch()"
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Design Order Method", "Digital Output Mode", "Data Object Map"],
    answer: "Document Object Model"
  },
  {
    question: "Which layout system is best for arranging items in rows and columns?",
    options: ["CSS Grid", "Alert boxes", "Console logs", "HTML comments"],
    answer: "CSS Grid"
  },
  {
    question: "What should API error handling show users?",
    options: ["A helpful message", "A blank page", "Only console errors", "Random hidden text"],
    answer: "A helpful message"
  }
];

const questionCounter = document.getElementById("questionCounter");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestion = document.getElementById("nextQuestion");
const restartQuiz = document.getElementById("restartQuiz");
const quizScore = document.getElementById("quizScore");

const jokeSetup = document.getElementById("jokeSetup");
const jokePunchline = document.getElementById("jokePunchline");
const loadJoke = document.getElementById("loadJoke");
const apiStatus = document.getElementById("apiStatus");

let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const renderQuestion = () => {
  const currentQuestion = questions[currentQuestionIndex];

  questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  questionText.textContent = currentQuestion.question;
  answerOptions.innerHTML = "";
  quizFeedback.textContent = "";
  quizFeedback.className = "feedback";
  hasAnswered = false;

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(button, option));
    answerOptions.appendChild(button);
  });

  nextQuestion.disabled = true;
  nextQuestion.textContent =
    currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next Question";
  quizScore.textContent = `Score: ${score}`;
};

const checkAnswer = (selectedButton, selectedAnswer) => {
  if (hasAnswered) {
    return;
  }

  const correctAnswer = questions[currentQuestionIndex].answer;
  const buttons = answerOptions.querySelectorAll(".answer-button");
  hasAnswered = true;

  buttons.forEach((button) => {
    button.disabled = true;

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (selectedAnswer === correctAnswer) {
    score += 1;
    quizFeedback.textContent = "Correct answer!";
    quizFeedback.classList.add("correct-text");
  } else {
    selectedButton.classList.add("incorrect");
    quizFeedback.textContent = `Incorrect. The correct answer is ${correctAnswer}.`;
    quizFeedback.classList.add("incorrect-text");
  }

  quizScore.textContent = `Score: ${score}`;
  nextQuestion.disabled = false;
};

const showQuizResults = () => {
  questionCounter.textContent = "Quiz complete";
  questionText.textContent = `You scored ${score} out of ${questions.length}.`;
  answerOptions.innerHTML = "";
  quizFeedback.textContent = "Use Restart to try the quiz again.";
  quizFeedback.className = "feedback correct-text";
  nextQuestion.disabled = true;
  quizScore.textContent = `Final Score: ${score}/${questions.length}`;
};

nextQuestion.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    showQuizResults();
  }
});

restartQuiz.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  renderQuestion();
});

const loadRandomJoke = async () => {
  apiStatus.textContent = "Loading a new joke...";
  jokeSetup.textContent = "";
  jokePunchline.textContent = "";
  loadJoke.disabled = true;

  try {
    const response = await fetch("https://official-joke-api.appspot.com/random_joke");

    if (!response.ok) {
      throw new Error("The joke API did not respond successfully.");
    }

    const joke = await response.json();
    jokeSetup.textContent = joke.setup;
    jokePunchline.textContent = joke.punchline;
    apiStatus.textContent = "Joke loaded successfully.";
  } catch (error) {
    jokeSetup.textContent = "Unable to load a joke right now.";
    jokePunchline.textContent = "Please check your internet connection and try again.";
    apiStatus.textContent = error.message;
  } finally {
    loadJoke.disabled = false;
  }
};

loadJoke.addEventListener("click", loadRandomJoke);

renderQuestion();
