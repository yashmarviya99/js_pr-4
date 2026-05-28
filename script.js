const quizData = [
  {
    question: "The arithmetic mean of the 5 consecutive integers starting with 's' is 'a'. What is the arithmetic mean of 9 consecutive integers that start with s + 2?",
    options: ["a + 4", "a + 5", "a + 6", "none of above"],
    correct: 0
  },
  {
    question: "What is the largest prime number less than 100?",
    options: ["93", "97", "99", "none of above"],
    correct: 1
  },
  {
    question: "If 2x + 3 = 9, what is the value of 4x - 1?",
    options: ["11", "10", "12", "none of above"],
    correct: 0
  },
  {
    question: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
    options: ["120 metres", "180 metres", "324 metres", "none of above"],
    correct: 3
  },
  {
    question: "What is the probability of getting a sum 9 from two throws of a dice?",
    options: ["1/6", "1/8", "1/9", "none of above"],
    correct: 2
  },
  {
    question: "The sum of ages of 5 children born at the intervals of 3 years each is 50 years. What is the age of the youngest child?",
    options: ["4 years", "8 years", "10 years", "none of above"],
    correct: 0
  },
  {
    question: "Find the greatest number that will divide 43, 91 and 183 so as to leave the same remainder in each case.",
    options: ["4", "7", "9", "13"],
    correct: 0
  },
  {
    question: "Which of the following is not a leap year?",
    options: ["700", "800", "1200", "2000"],
    correct: 0
  },
  {
    question: "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:",
    options: ["15", "16", "18", "25"],
    correct: 1
  },
  {
    question: "A vendor bought toffees at 6 for a rupee. How many for a rupee must he sell to gain 20%?",
    options: ["3", "4", "5", "6"],
    correct: 2
  }
];

function initQuiz() {
  //Sabhi Constants iddher hai re baba...
  const continer = document.getElementById("mainContiner");
  
  const qNumEle = document.getElementById("qNum");
  const qTextEle = document.getElementById("questionText");
  const optionsContiner = document.getElementById("optionsContiner");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const submitBtn = document.getElementById("submitBtn");
  const gridContiner = document.getElementById("questionGrid");
  const resultContiner = document.getElementById("resultSection");
  
  let currentIndex = 0;
  
  const userAnswers = new Array(10).fill(null);

  function renderGrid() {
    gridContiner.innerHTML = "";
    for (let i = 0; i < quizData.length; i++) {
      const btn = document.createElement("div");
      
      btn.innerHTML = i + 1;
      
      btn.classList.add("gridBtn");
      
      if (i === currentIndex) {
        btn.classList.add("current");
      } else if (userAnswers[i] !== null) {
        btn.classList.add("answered");
      } else {
        btn.classList.add("notAttempted");
      }
      
      btn.addEventListener("click", () => {
        currentIndex = i;
        renderQuestion();
        renderGrid();
      });
      
      gridContiner.appendChild(btn);
    }
  }

  function renderQuestion() {
    console.log("Current Index: ", currentIndex);
    
    qNumEle.innerHTML = currentIndex + 1;
    qTextEle.innerHTML = quizData[currentIndex].question;
    optionsContiner.innerHTML = "";
    
    quizData[currentIndex].options.forEach((opt, idx) => {
      const label = document.createElement("label");
      label.classList.add("optionLabel");
      
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "option";
      radio.value = idx;
      
      if (userAnswers[currentIndex] === idx) {
        radio.checked = true;
      }
      
      radio.addEventListener("change", () => {
        userAnswers[currentIndex] = idx;
        renderGrid();
      });
      
      label.appendChild(radio);
      label.appendChild(document.createTextNode(" " + opt));
      optionsContiner.appendChild(label);
    });
    
    if (currentIndex === 0) {
      prevBtn.style.display = "none";
    } else {
      prevBtn.style.display = "inline-block";
    }
    
    if (currentIndex === quizData.length - 1) {
      nextBtn.style.display = "none";
    } else {
      nextBtn.style.display = "inline-block";
    }
  }

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
      renderGrid();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentIndex < quizData.length - 1) {
      currentIndex++;
      renderQuestion();
      renderGrid();
    }
  });

  submitBtn.addEventListener("click", () => {
    showResults();
  });

  function showResults() {
    try {
      let isAllAnswered = true;
      for (let i = 0; i < userAnswers.length; i++) {
        if (userAnswers[i] === null) {
          isAllAnswered = false;
        }
      }
      if (!isAllAnswered) {
        throw "Please answer all questions before submitting";
      }
    } catch (error) {
      console.log("Error: ", error);
      console.error(error);
    } finally {
      console.log();
    }

    continer.style.display = "none";
    resultContiner.style.display = "block";
    resultContiner.innerHTML = "";
    
    let score = 0;
    
    const h2 = document.createElement("h2");
    h2.innerHTML = "Test Results";
    resultContiner.appendChild(h2);
    
    quizData.forEach((q, i) => {
      const div = document.createElement("div");
      div.classList.add("resultItem");
      
      const qText = document.createElement("p");
      qText.innerHTML = `<strong>Q${i + 1}:</strong> ${q.question}`;
      div.appendChild(qText);
      
      const ansText = document.createElement("p");
      if (userAnswers[i] === q.correct) {
        score++;
        div.classList.add("correct");
        ansText.innerHTML = `Your answer: ${q.options[userAnswers[i]]} (Correct)`;
      } else if (userAnswers[i] !== null) {
        div.classList.add("incorrect");
        ansText.innerHTML = `Your answer: ${q.options[userAnswers[i]]} (Incorrect) | Correct answer: ${q.options[q.correct]}`;
      } else {
        div.classList.add("unattempted");
        ansText.innerHTML = `Not attempted | Correct answer: ${q.options[q.correct]}`;
      }
      div.appendChild(ansText);
      resultContiner.appendChild(div);
    });
    
    const scoreText = document.createElement("h3");
    scoreText.innerHTML = `Total Score: ${score} / ${quizData.length}`;
    resultContiner.insertBefore(scoreText, resultContiner.childNodes[1]);
  }

  renderQuestion();
  renderGrid();
}

function startTimer() {
  //ye to mene jo mila vo hi daal diya samje
  let time = 42 * 60 + 39;
  const hrEle = document.getElementById("hours");
  const minEle = document.getElementById("minutes");
  const secEle = document.getElementById("seconds");
  
  const timeVld = setInterval(() => {
    if (time <= 0) {
      clearInterval(timeVld);
      return;
    }
    time--;
    
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = Math.floor(time % 60);
    
    hrEle.innerHTML = h < 10 ? "0" + h : h;
    minEle.innerHTML = m < 10 ? "0" + m : m;
    secEle.innerHTML = s < 10 ? "0" + s : s;
  }, 1000);
}

window.addEventListener("load", () => {
  initQuiz();
  startTimer();
});
