let totalTime = 20 * 60;
let timerInterval;

const quizData = [
  {
    q: "Which statement about overfitting is MOST accurate?",
    options: ["A) Performs well on training but poorly on unseen data",
              "B) Poor on both",
              "C) Fewer parameters",
              "D) Ignores training"],
    answer: "A"
  },
  {
    q: "Which improves generalization?",
    options: ["A) Increasing complexity","B) Reducing data","C) Regularization","D) Memorization"],
    answer: "C"
  },
  {
    q: "In supervised learning, what is required?",
    options: ["A) Only input","B) Only output","C) Input-output pairs","D) No data"],
    answer: "C"
  },
  {
    q: "Best for classification?",
    options: ["A) Linear Regression","B) K-Means","C) Decision Tree","D) PCA"],
    answer: "C"
  },
  {
    q: "Confusion matrix measures?",
    options: ["A) Speed","B) Correctness","C) Size","D) Learning rate"],
    answer: "B"
  },
  {
    q: "LinearRegression output?",
    options: ["A) 6","B) 8","C) 4","D) Error"],
    answer: "B"
  },
  {
    q: "NumPy a*b output?",
    options: ["A) [5,7,9]","B) [4,10,18]","C) Error","D) Merge"],
    answer: "B"
  },
  {
    q: "KMeans cluster centers?",
    options: ["A) 2","B) 4","C) 1","D) Error"],
    answer: "A"
  },
  {
    q: "df.shape output?",
    options: ["A) (2,3)","B) (3,2)","C) (1,6)","D) Error"],
    answer: "B"
  },
  {
    q: "Mean after StandardScaler?",
    options: ["A) 1","B) 0","C) 2","D) Error"],
    answer: "B"
  },
  {
    q: "K-Means is?",
    options: ["A) Supervised","B) Labeled","C) Minimizes cluster variance","D) Regression only"],
    answer: "C"
  },
  {
    q: "NOT a type of ML?",
    options: ["A) Supervised","B) Unsupervised","C) Reinforcement","D) Deterministic"],
    answer: "D"
  },
  {
    q: "High learning rate causes?",
    options: ["A) Slow convergence","B) Divergence","C) Accuracy boost","D) No effect"],
    answer: "B"
  },
  {
    q: "Metric for classification?",
    options: ["A) MSE","B) Accuracy","C) R2","D) Mean"],
    answer: "B"
  },
  {
    q: "Deep learning framework?",
    options: ["A) NumPy","B) Pandas","C) TensorFlow","D) Matplotlib"],
    answer: "C"
  },
  {
    q: "100% train & 50% test accuracy?",
    options: ["A) Underfitting","B) Overfitting","C) Balanced","D) Perfect"],
    answer: "B"
  },
  {
    q: "Common dataset split?",
    options: ["A) 90-10","B) 50-50","C) 70-30","D) 100-0"],
    answer: "C"
  },
  {
    q: "Neural networks require?",
    options: ["A) Linear only","B) No overfit","C) Activation functions","D) Images only"],
    answer: "C"
  },
  {
    q: "Reduces overfitting?",
    options: ["A) Noise","B) Dropout","C) Remove data","D) Infinite epochs"],
    answer: "B"
  },
  {
    q: "Data visualization library?",
    options: ["A) NumPy","B) Pandas","C) Matplotlib","D) Sklearn"],
    answer: "C"
  }
];

function loadQuestions() {
  let container = document.getElementById("questions");
  quizData.forEach((item, index) => {
    let qHTML = `<p>${index+1}. ${item.q}</p>`;
    item.options.forEach(opt => {
      let val = opt.charAt(0);
      qHTML += `<input type="radio" name="q${index}" value="${val}"> ${opt}<br>`;
    });
    container.innerHTML += qHTML;
  });
}

function startTimer() {
  timerInterval = setInterval(() => {
    let m = Math.floor(totalTime / 60);
    let s = totalTime % 60;
    document.getElementById("timer").innerText =
      `Time Left: ${m}:${s < 10 ? "0" : ""}${s}`;
    totalTime--;

    if (totalTime < 0) {
      clearInterval(timerInterval);
      alert("Time up!");
      submitQuiz();
    }
  }, 1000);
}

function submitQuiz() {
  let score = 0;

  quizData.forEach((q, index) => {
    let selected = document.querySelector(`input[name="q${index}"]:checked`);
    if (selected && selected.value === q.answer) score++;
  });

  alert("Your Score: " + score + "/20");
  clearInterval(timerInterval);
}

// Anti-cheat
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    alert("Tab switch detected!");
    submitQuiz();
  }
});

document.addEventListener("contextmenu", e => e.preventDefault());

document.onkeydown = function(e) {
  if (e.keyCode == 123) return false;
};

function enterFullscreen() {
  document.documentElement.requestFullscreen();
}

function startQuiz() {
  enterFullscreen();
  loadQuestions();
  startTimer();
}