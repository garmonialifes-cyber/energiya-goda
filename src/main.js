const YEAR_ENERGY = 2;

const meanings = {
  1: {
    title: "Год нового цикла",
    summary: "Перед вами открывается новая девятилетняя глава. Это время самостоятельных решений, инициативы и смелых начинаний: важно не ждать идеальных условий, а обозначить первый шаг.",
    theme: "Начало, независимость и лидерство.",
    support: "Ясное намерение, уверенность и готовность пробовать.",
    focus: "Выберите один проект, который хотите начать именно от себя, и назначьте дату первого действия."
  },
  2: {
    title: "Год партнёрства",
    summary: "Энергия года направлена на отношения, сотрудничество и тонкую настройку. События могут развиваться медленнее, чем хочется, зато через диалог и внимание к деталям приходят особенно ценные результаты.",
    theme: "Союзы, дипломатия и терпение.",
    support: "Умение слышать, мягкость и внимание к нюансам.",
    focus: "Укрепите важные связи и определите, где вам нужна поддержка, а где — более ясные личные границы."
  },
  3: {
    title: "Год самовыражения",
    summary: "Год приглашает проявляться заметнее: говорить, писать, творить и делиться идеями. Вдохновение усиливается через общение, но рассеивание на слишком много увлечений может забирать силы.",
    theme: "Творчество, общение и радость.",
    support: "Игра, искренность и лёгкость в самовыражении.",
    focus: "Дайте одной творческой идее регулярное место в календаре и доведите её до результата, которым можно поделиться."
  },
  4: {
    title: "Год прочной основы",
    summary: "Наступает время систематизации и надёжных решений. Энергия четвёрки помогает навести порядок в делах, финансах, быту и здоровье — не рывком, а последовательной ежедневной работой.",
    theme: "Структура, дисциплина и стабильность.",
    support: "План, режим и внимание к практическим деталям.",
    focus: "Выберите одну сферу, которой нужна опора, и создайте простую систему, которую реально соблюдать весь год."
  },
  5: {
    title: "Год перемен",
    summary: "Горизонт расширяется: вероятны новые знакомства, поездки, впечатления и смена привычного сценария. Гибкость открывает возможности, а чрезмерная импульсивность может создавать лишнюю суету.",
    theme: "Движение, свобода и новый опыт.",
    support: "Любопытство, адаптивность и готовность менять маршрут.",
    focus: "Запланируйте один осознанный эксперимент, оставив в расписании достаточно пространства для неожиданных возможностей."
  },
  6: {
    title: "Год заботы и гармонии",
    summary: "В центре года — дом, близкие, ответственность и создание красоты вокруг себя. Важно заботиться не только о других, но и о собственном равновесии, не принимая на себя больше необходимого.",
    theme: "Отношения, дом и зрелая ответственность.",
    support: "Тепло, надёжность и умение создавать уют.",
    focus: "Решите, какое изменение сделает ваш дом или близкие отношения более гармоничными, и начните с него."
  },
  7: {
    title: "Год внутренней глубины",
    summary: "Это время замедлиться, исследовать и услышать себя. Учёба, анализ, уединение и работа со смыслом приносят больше, чем гонка за внешними достижениями. Ответы приходят через внимательное наблюдение.",
    theme: "Знания, интуиция и переосмысление.",
    support: "Тишина, концентрация и доверие внутреннему опыту.",
    focus: "Выделите регулярное время без внешнего шума — для чтения, дневника, прогулок или глубокого изучения одной темы."
  },
  8: {
    title: "Год результата и влияния",
    summary: "Энергия восьмёрки обращает внимание на цели, ресурсы, карьеру и материальные достижения. Год просит действовать масштабно и ответственно, опираясь на честную оценку сил и прозрачные договорённости.",
    theme: "Достижения, финансы и управление ресурсами.",
    support: "Стратегия, деловая зрелость и уверенность в своей ценности.",
    focus: "Сформулируйте измеримую цель на год и пересматривайте финансовые и рабочие решения через её призму."
  },
  9: {
    title: "Год завершения",
    summary: "Завершается большой цикл: пора подводить итоги, отпускать отжившее и освобождать место для нового. Опыт прошлых лет становится ресурсом для мудрых решений, помощи другим и внутреннего обновления.",
    theme: "Итоги, отпускание и завершение цикла.",
    support: "Принятие, благодарность и широкий взгляд на происходящее.",
    focus: "Составьте список того, что вы готовы завершить или отпустить, и выберите одно конкретное завершение на ближайший месяц."
  }
};

const liveContent = {
  1: {
    question: "Что вы хотите начать в 2027 году?",
    cue: "Подчеркните: новый цикл не требует начинать всё сразу. Помогите зрителям назвать один посильный первый шаг."
  },
  2: {
    question: "Какие отношения или партнёрство вы хотите укрепить?",
    cue: "Говорите о сотрудничестве без растворения в другом человеке. Обратите внимание на баланс диалога, поддержки и личных границ."
  },
  3: {
    question: "Как вы хотите проявить себя и своё творчество?",
    cue: "Пригласите зрителей выбрать один способ самовыражения. Напомните, что вдохновение усиливается, когда идею доводят до видимого результата."
  },
  4: {
    question: "Какую прочную опору вы хотите создать?",
    cue: "Переведите разговор в практическую плоскость: режим, финансы, дом или рабочая система. Маленький повторяемый шаг здесь важнее грандиозного плана."
  },
  5: {
    question: "Какую перемену вы готовы впустить в свою жизнь?",
    cue: "Поддержите желание нового опыта, но предложите отличать осознанный эксперимент от импульсивного решения. Спросите, что поможет сохранить гибкость."
  },
  6: {
    question: "Что вы хотите привнести в дом и близкие отношения?",
    cue: "Подчеркните заботу о себе наравне с заботой о других. Предложите назвать одно изменение, которое добавит тепла без лишней ответственности."
  },
  7: {
    question: "Что вы хотите понять, изучить или переосмыслить?",
    cue: "Дайте зрителям разрешение замедлиться. Поговорите о ценности тишины, учёбы и времени наедине с собой без ощущения, что нужно постоянно достигать."
  },
  8: {
    question: "Какой конкретный результат вы хотите получить?",
    cue: "Помогите сформулировать измеримую цель и увидеть необходимые ресурсы. Подчеркните честные договорённости и уважение к собственной ценности."
  },
  9: {
    question: "Что вам пора завершить или отпустить?",
    cue: "Ведите тему бережно: завершение не обязано быть драматичным. Предложите выбрать одно посильное завершение и поблагодарить прошлый опыт."
  }
};

const form = document.querySelector("#birth-form");
const dayInput = document.querySelector("#birth-day");
const monthInput = document.querySelector("#birth-month");
const errorMessage = document.querySelector("#form-error");
const emptyState = document.querySelector("#empty-state");
const resultContent = document.querySelector("#result-content");
const resultNumber = document.querySelector("#result-number");
const resultTitle = document.querySelector("#result-title");
const resultSummary = document.querySelector("#result-summary");
const resultTheme = document.querySelector("#result-theme");
const resultSupport = document.querySelector("#result-support");
const resultFocus = document.querySelector("#result-focus");
const calculationValue = document.querySelector("#calculation-value");
const copyButton = document.querySelector("#copy-result");
const printButton = document.querySelector("#print-result");
const resetButton = document.querySelector("#reset-result");
const copyStatus = document.querySelector("#copy-status");
const openLiveButton = document.querySelector("#open-live");
const liveMode = document.querySelector("#live-mode");
const closeLiveButton = document.querySelector("#close-live");
const liveNumber = document.querySelector("#live-number");
const liveNumberTitle = document.querySelector("#live-number-title");
const liveSummary = document.querySelector("#live-summary");
const liveQuestion = document.querySelector("#live-question");
const liveHostCue = document.querySelector("#live-host-cue");
const liveHostFocus = document.querySelector("#live-host-focus");
const liveNumberButtons = [...document.querySelectorAll("[data-live-number]")];
const copyLiveQuestionButton = document.querySelector("#copy-live-question");
const liveCopyStatus = document.querySelector("#live-copy-status");

let currentResult = null;
let copyTimer;
let liveCopyTimer;
let selectedLiveNumber = 1;
let focusBeforeLive = null;

function reduceToDigit(value) {
  const steps = [value];
  let current = value;
  while (current > 9) {
    current = String(current).split("").reduce((sum, digit) => sum + Number(digit), 0);
    steps.push(current);
  }
  return { number: current, steps };
}

function formatCalculation(day, month, total, steps) {
  const parts = [`${day} + ${month} + ${YEAR_ENERGY} = ${total}`];
  for (let index = 0; index < steps.length - 1; index += 1) {
    const value = steps[index];
    const digits = String(value).split("").join(" + ");
    parts.push(`${digits} = ${steps[index + 1]}`);
  }
  return parts.join("  →  ");
}

function validate() {
  const dayRaw = dayInput.value.trim();
  const monthRaw = monthInput.value.trim();
  const day = Number(dayRaw);
  const month = Number(monthRaw);
  const validDay = /^\d+$/.test(dayRaw) && Number.isInteger(day) && day >= 1 && day <= 31;
  const validMonth = /^\d+$/.test(monthRaw) && Number.isInteger(month) && month >= 1 && month <= 12;

  dayInput.setAttribute("aria-invalid", String(!validDay));
  monthInput.setAttribute("aria-invalid", String(!validMonth));

  if (!validDay || !validMonth) {
    errorMessage.textContent = "Проверьте дату: день должен быть от 1 до 31, месяц — от 1 до 12.";
    errorMessage.hidden = false;
    (!validDay ? dayInput : monthInput).focus();
    return null;
  }

  errorMessage.hidden = true;
  errorMessage.textContent = "";
  return { day, month };
}

function revealNumber() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  resultNumber.animate(
    [
      { opacity: 0, transform: "scale(.95)" },
      { opacity: 1, transform: "scale(1)" }
    ],
    { duration: 240, easing: "ease-out" }
  );
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const date = validate();
  if (!date) return;

  const total = date.day + date.month + YEAR_ENERGY;
  const reduced = reduceToDigit(total);
  const meaning = meanings[reduced.number];
  const calculation = formatCalculation(date.day, date.month, total, reduced.steps);

  currentResult = { ...date, ...reduced, meaning, calculation };
  resultNumber.textContent = reduced.number;
  document.querySelector("#result").dataset.n = String(reduced.number);
  resultTitle.textContent = meaning.title;
  resultSummary.textContent = meaning.summary;
  resultTheme.textContent = meaning.theme;
  resultSupport.textContent = meaning.support;
  resultFocus.textContent = meaning.focus;
  calculationValue.textContent = calculation;
  copyStatus.textContent = "";
  emptyState.hidden = true;
  resultContent.hidden = false;
  revealNumber();

  if (window.matchMedia("(max-width: 700px)").matches) {
    document.querySelector("#result").scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start"
    });
  }
});

[dayInput, monthInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    if (!errorMessage.hidden) {
      errorMessage.hidden = true;
      errorMessage.textContent = "";
    }
  });
});

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const successful = document.execCommand("copy");
  textarea.remove();
  if (!successful) throw new Error("Copy unavailable");
}

copyButton.addEventListener("click", async () => {
  if (!currentResult) return;
  clearTimeout(copyTimer);
  const text = `Мой личный год 2027 — ${currentResult.number}. ${currentResult.meaning.title}.\n${currentResult.meaning.summary}\nГлавная тема: ${currentResult.meaning.theme}\nРасчёт: ${currentResult.calculation}`;
  try {
    await copyText(text);
    copyStatus.textContent = "Результат скопирован.";
  } catch {
    copyStatus.textContent = "Не удалось скопировать автоматически. Выделите текст результата и скопируйте его вручную.";
  }
  copyTimer = setTimeout(() => { copyStatus.textContent = ""; }, 4000);
});

printButton.addEventListener("click", () => {
  if (currentResult) window.print();
});

resetButton.addEventListener("click", () => {
  form.reset();
  currentResult = null;
  clearTimeout(copyTimer);
  copyStatus.textContent = "";
  errorMessage.hidden = true;
  dayInput.removeAttribute("aria-invalid");
  monthInput.removeAttribute("aria-invalid");
  resultContent.hidden = true;
  emptyState.hidden = false;
  dayInput.focus();
});

function setLiveNumber(number, moveFocus = false) {
  if (!meanings[number] || !liveContent[number]) return;
  selectedLiveNumber = number;
  const meaning = meanings[number];
  liveNumber.textContent = number;
  liveMode.dataset.n = String(number);
  liveNumberTitle.textContent = meaning.title;
  liveSummary.textContent = meaning.summary;
  liveQuestion.textContent = liveContent[number].question;
  liveHostCue.textContent = liveContent[number].cue;
  liveHostFocus.textContent = meaning.focus;
  liveNumberButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.liveNumber) === number));
  });
  clearTimeout(liveCopyTimer);
  liveCopyStatus.textContent = "";
  if (moveFocus) liveNumberButtons[number - 1].focus({ preventScroll: true });
  if (!liveMode.hidden && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    liveNumber.animate(
      [{ opacity: 0, transform: "scale(.95)" }, { opacity: 1, transform: "scale(1)" }],
      { duration: 240, easing: "ease-out" }
    );
  }
}

function setBackgroundInert(isInert) {
  [...document.body.children].forEach((element) => {
    if (element !== liveMode && element.tagName !== "SCRIPT") element.inert = isInert;
  });
}

function openLiveMode() {
  focusBeforeLive = document.activeElement;
  setLiveNumber(currentResult?.number || selectedLiveNumber);
  liveMode.hidden = false;
  document.body.classList.add("live-open");
  setBackgroundInert(true);
  liveNumberButtons[selectedLiveNumber - 1].focus({ preventScroll: true });
}

function closeLiveMode() {
  if (liveMode.hidden) return;
  liveMode.hidden = true;
  document.body.classList.remove("live-open");
  setBackgroundInert(false);
  clearTimeout(liveCopyTimer);
  liveCopyStatus.textContent = "";
  if (focusBeforeLive?.isConnected) focusBeforeLive.focus({ preventScroll: true });
}

openLiveButton.addEventListener("click", openLiveMode);

// Режим эфира открывается по ссылке с ?efir или #efir — для ведущей, на главной кнопки нет.
if (new URLSearchParams(location.search).has("efir") || location.hash === "#efir") openLiveMode();
closeLiveButton.addEventListener("click", closeLiveMode);

liveNumberButtons.forEach((button) => {
  button.addEventListener("click", () => setLiveNumber(Number(button.dataset.liveNumber)));
});

copyLiveQuestionButton.addEventListener("click", async () => {
  clearTimeout(liveCopyTimer);
  const text = `${selectedLiveNumber}. ${meanings[selectedLiveNumber].title}\n${liveContent[selectedLiveNumber].question}\nНапишите ответ одним словом или короткой фразой в комментариях.`;
  try {
    await copyText(text);
    liveCopyStatus.textContent = "Вопрос скопирован.";
  } catch {
    liveCopyStatus.textContent = "Не удалось скопировать автоматически. Выделите вопрос и скопируйте его вручную.";
  }
  liveCopyTimer = setTimeout(() => { liveCopyStatus.textContent = ""; }, 4000);
});

document.addEventListener("keydown", (event) => {
  if (liveMode.hidden) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeLiveMode();
    return;
  }

  let nextNumber = null;
  if (event.key === "ArrowRight") nextNumber = selectedLiveNumber === 9 ? 1 : selectedLiveNumber + 1;
  if (event.key === "ArrowLeft") nextNumber = selectedLiveNumber === 1 ? 9 : selectedLiveNumber - 1;
  if (event.key === "Home") nextNumber = 1;
  if (event.key === "End") nextNumber = 9;
  if (nextNumber) {
    event.preventDefault();
    setLiveNumber(nextNumber, true);
    return;
  }

  if (event.key === "Tab") {
    const focusable = [...liveMode.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")]
      .filter((element) => element.offsetParent !== null);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || !liveMode.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});
