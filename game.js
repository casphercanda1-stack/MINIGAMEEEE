let cards = ["🍎","🍎","🍌","🍌","🍇","🍇","🍒","🍒","🥕","🥕","🍑","🍑"];
cards.sort(() => 0.5 - Math.random());

const game = document.getElementById("game");
let firstCard = null;
let secondCard = null;
let lockBoard = false;

cards.forEach((emoji, index) => {
  let div = document.createElement("div");
  div.classList.add("card");
  div.dataset.value = emoji;
  div.dataset.index = index;
  div.onclick = flipCard;
  game.appendChild(div);
});

function flipCard() {
  if (lockBoard || this.classList.contains("flipped")) return;

  this.classList.add("flipped");
  this.innerHTML = this.dataset.value;

  if (!firstCard) {
    firstCard = this;
  } else {
    secondCard = this;
    lockBoard = true;

    if (firstCard.dataset.value === secondCard.dataset.value) {
      resetTurn();
    } else {
      setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        firstCard.innerHTML = "";
        secondCard.innerHTML = "";
        resetTurn();
      }, 1000);
    }
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}
