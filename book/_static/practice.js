document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-number-explorer]").forEach((explorer) => {
    const slider = explorer.querySelector("input[type='range']");
    const value = explorer.querySelector("[data-slider-value]");
    const reading = explorer.querySelector("[data-slider-reading]");

    const update = () => {
      const number = Number(slider.value);
      value.textContent = number > 0 ? `+${number}` : String(number);
      reading.textContent = number === 0
        ? "点 A 在原点。"
        : `点 A 在原点${number > 0 ? "右边" : "左边"} ${Math.abs(number)} 个单位长度处。`;
    };

    slider.addEventListener("input", update);
    update();
  });

  document.querySelectorAll("[data-quiz]").forEach((quiz, quizIndex) => {
    const questions = [...quiz.querySelectorAll(".quiz-question")];
    const score = quiz.querySelector("[data-quiz-score]");
    const storageKey = `open-math-quiz-${quizIndex}`;
    const answers = JSON.parse(localStorage.getItem(storageKey) || "{}");

    const renderScore = () => {
      const completed = Object.keys(answers).length;
      const correct = Object.values(answers).filter(Boolean).length;
      score.textContent = completed === questions.length
        ? `得分 ${correct} / ${questions.length}`
        : `完成 ${completed} / ${questions.length}`;
    };

    questions.forEach((question, index) => {
      question.querySelectorAll("button[data-choice]").forEach((button) => {
        button.addEventListener("click", () => {
          const isCorrect = button.dataset.choice === question.dataset.answer;
          question.querySelectorAll("button").forEach((item) => item.classList.remove("correct", "incorrect"));
          button.classList.add(isCorrect ? "correct" : "incorrect");
          question.querySelector(".quiz-feedback").textContent = isCorrect
            ? "回答正确。"
            : "再想一想：回到本章对应概念，借助数轴判断。";
          answers[index] = isCorrect;
          localStorage.setItem(storageKey, JSON.stringify(answers));
          renderScore();
        });
      });
    });

    quiz.querySelector("[data-reset-quiz]").addEventListener("click", () => {
      Object.keys(answers).forEach((key) => delete answers[key]);
      localStorage.removeItem(storageKey);
      quiz.querySelectorAll("button").forEach((button) => button.classList.remove("correct", "incorrect"));
      quiz.querySelectorAll(".quiz-feedback").forEach((feedback) => { feedback.textContent = ""; });
      renderScore();
    });

    renderScore();
  });
});
