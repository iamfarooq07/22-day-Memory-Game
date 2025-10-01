const btn = document.getElementById("restartBtn");
const movesVal = document.getElementById("moves");
const timeVal = document.getElementById("timer");
const gridCol = document.querySelector(".grid");

let ans = [
  "Farooq",
  "Ali",
  "Zubair",
  "Umer",
  "Zeeshan",
  "Salman",
  "Bilal",
  "shazaib",
];
let cards = [];
let firstCard = null;
let secendCard = null;
let seconds = 0;
let moves = 0;
let timer;

function stuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  gridCol.innerHTML = "";
  cards = stuffle([...ans, ...ans]);
  cards.forEach((val) => {
    const card = document.createElement("div");
    // console.log((card.classList = "card"));
    card.classList = "card";
    card.innerHTML = ` <div class="front">❓</div>
      <div class="back">${val}</div>`;

    card.addEventListener("click", () => flipCard(card));
    gridCol.appendChild(card);
  });
  console.log("clicked me");
}

function flipCard(card) {
  if (card.classList.contains("flipped")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else {
    secendCard = card;
    moves++;
    movesVal.textContent = moves;
    checkMatch();
  }
}

function checkMatch() {
  const firstIcon = firstCard.querySelector(".back").textContent;
  const secendIcon = secendCard.querySelector(".back").textContent;

  if (firstIcon === secendIcon) {
    firstCard = null;
    secendCard = null;
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secendCard.classList.remove("flipped");

      firstCard = null;
      secendCard = null;
    }, 800);
  }
}

function setTime() {
  clearInterval(timer);
  seconds = 0;
  timer = setInterval(() => {
    seconds++;
    let mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    let secs = String(seconds % 60).padStart(2, "0");
    timeVal.textContent = `${mins}:${secs}`;
  }, 1000);
}

btn.addEventListener("click", () => {
  moves = 0;
  movesVal.textContent = "0";
  firstCard = null;
  secendCard = null;
  createBoard();
  setTime();
});

createBoard();
setTime();
