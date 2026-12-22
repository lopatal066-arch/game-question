(function () {
  "use strict";

  const ANSWERS = [
    "teeworlds",
    "teeworld",
    "ddnet",
    "ddrace",
    "ddracenetwork",
    "ddnetnetwork",
  ];

  const RU_ANSWERS = [
    "дднет",
    "тиворлдс",
    "тиворлдс",
    "тивордс",
    "тиворлд",
    "ти ворлдс",
  ];

  const answerEl = document.getElementById("answer");
  const submitBtn = document.getElementById("submit");
  const msgEl = document.getElementById("msg");
  const hintBtn = document.getElementById("hint-btn");
  const hintEl = document.getElementById("hint");
  const formArea = document.getElementById("form-area");
  const successEl = document.getElementById("success");
  const confettiEl = document.getElementById("confetti");

  let wrongCount = 0;

  // Приводим ответ к простому виду: нижний регистр, похожие кириллические буквы → латиница, только a-z0-9.
  function normalize(value) {
    const map = {
      "а": "a", "е": "e", "о": "o", "р": "p", "с": "c", "у": "y",
      "х": "x", "к": "k", "м": "m", "т": "t", "н": "h", "в": "b",
    };
    return String(value || "")
      .toLowerCase()
      .split("")
      .map(function (ch) { return map[ch] || ch; })
      .join("")
      .replace(/[^a-z0-9]/g, "");
  }

  function spawnConfetti() {
    confettiEl.innerHTML = "";
    const colors = ["#f2b23e", "#7bd88f", "#ef5350", "#5aa9e6", "#ffffff", "#e879f9"];
    for (let i = 0; i < 90; i++) {
      const bit = document.createElement("i");
      bit.style.left = Math.random() * 100 + "%";
      bit.style.background = colors[Math.floor(Math.random() * colors.length)];
      bit.style.animationDuration = (2.2 + Math.random() * 2.2) + "s";
      bit.style.animationDelay = (Math.random() * 0.7) + "s";
      bit.style.width = (6 + Math.random() * 6) + "px";
      bit.style.height = (10 + Math.random() * 8) + "px";
      confettiEl.appendChild(bit);
    }
  }

  function shakeInput() {
    answerEl.classList.remove("shake");
    void answerEl.offsetWidth;
    answerEl.classList.add("shake");
  }

  function showHint() {
    hintEl.textContent = "Это открытый 2D-экшен с круглыми персонажами. Название начинается на «T»… а если ты знаешь популярную модификацию — подойдёт и «D…».";
    hintEl.classList.remove("hidden");
    hintBtn.textContent = "Подсказка открыта";
  }

  function submit() {
    const value = answerEl.value;
    const norm = normalize(value);

    if (!norm) {
      msgEl.textContent = "Сначала напиши название игры.";
      msgEl.classList.remove("ok");
      shakeInput();
      return;
    }

    const rawNorm = String(value || "").toLowerCase().replace(/[^a-zа-яё0-9]/g, "");
    const rawPhrase = String(value || "").trim().toLowerCase().replace(/\s+/g, " ");

    // Секретная фраза после бота
    if (rawPhrase === "я вовсе не геймер" || rawPhrase === "я вовсе не геймер\"") {
      formArea.classList.add("hidden");
      document.getElementById("secret").classList.remove("hidden");
      return;
    }

    const correct = ANSWERS.indexOf(norm) !== -1 ||
      RU_ANSWERS.indexOf(rawNorm) !== -1 ||
      norm.indexOf("teeworld") === 0 ||
      norm.indexOf("ddrace") === 0;

    if (correct) {
      formArea.classList.add("hidden");
      successEl.classList.remove("hidden");
      spawnConfetti();
      return;
    }

    wrongCount++;
    msgEl.classList.remove("ok");
    if (wrongCount >= 2) {
      msgEl.textContent = "Всё ещё не то. Открой подсказку ниже — там точно есть зацепка.";
      showHint();
    } else {
      msgEl.textContent = "Не то. Попробуй ещё раз.";
    }
    shakeInput();
    answerEl.select();
  }

  submitBtn.addEventListener("click", submit);
  answerEl.addEventListener("keydown", function (e) {
    if (e.key === "Enter") submit();
  });
  hintBtn.addEventListener("click", showHint);
  answerEl.focus();
})();
