const moves = [
  { number: 1, name: "ROCK", emoji: "👊" },
  { number: 2, name: "PAPER", emoji: "✋" },
  { number: 3, name: "SCISSORS", emoji: "✌️" }
];

const modeButtons = document.querySelectorAll(".mode-button");
const repeatToggle = document.querySelector(".repeat-toggle");
const generateButton = document.querySelector("#generate-button");
const resultContent = document.querySelector("#result-content");
const resultPlaceholder = document.querySelector("#result-placeholder");
const moveResult = document.querySelector("#move-result");
const numberResult = document.querySelector("#number-result");
const resultEmoji = document.querySelector("#result-emoji");
const moveName = document.querySelector("#move-name");
const resultNumber = document.querySelector("#result-number");
const numberName = document.querySelector("#number-name");

let mode = "move";
let avoidRepeats = true;
let previousMove = null;
let animationFrame = null;

function randomInteger(max) {
  const range = 0x100000000;
  const limit = range - (range % max);
  const value = new Uint32Array(1);

  do {
    window.crypto.getRandomValues(value);
  } while (value[0] >= limit);

  return (value[0] % max) + 1;
}

function chooseMove() {
  if (!avoidRepeats || previousMove === null) {
    return randomInteger(moves.length);
  }

  const candidate = randomInteger(moves.length - 1);
  return candidate >= previousMove ? candidate + 1 : candidate;
}

function renderResult() {
  resultPlaceholder.hidden = previousMove !== null;
  moveResult.hidden = previousMove === null || mode !== "move";
  numberResult.hidden = previousMove === null || mode !== "number";

  if (previousMove === null) {
    return;
  }

  const move = moves[previousMove - 1];
  resultEmoji.textContent = move.emoji;
  moveName.textContent = move.name;
  resultNumber.textContent = move.number;
  numberName.textContent = move.name;
}

function animateResult() {
  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
  }

  resultContent.classList.remove("is-changing");
  animationFrame = requestAnimationFrame(() => {
    resultContent.classList.add("is-changing");
    animationFrame = null;
  });
}

function generateMove() {
  previousMove = chooseMove();
  renderResult();
  animateResult();
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    modeButtons.forEach((modeButton) => {
      modeButton.setAttribute("aria-pressed", String(modeButton === button));
    });
    renderResult();
  });
});

repeatToggle.addEventListener("click", () => {
  avoidRepeats = !avoidRepeats;
  repeatToggle.setAttribute("aria-pressed", String(avoidRepeats));
});

generateButton.addEventListener("click", generateMove);

document.addEventListener("keydown", (event) => {
  if (event.key !== " " && event.key !== "Enter") {
    return;
  }

  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  const target = event.target;
  if (target instanceof Element) {
    const interactive = target.closest(
      "button, a, input, select, textarea, [role='button'], [role='link'], [role='checkbox'], [role='switch'], [role='radio'], [role='tab'], [role='menuitem']"
    );

    if (interactive || target.isContentEditable) {
      return;
    }
  }

  event.preventDefault();
  generateMove();
});
