const booster = document.getElementById("booster");
const cardDiv = document.getElementById("card");
const audio = new Audio("audio/coin.mp3");
const album = document.getElementById("album");
const albumIcon = document.getElementById("album-icon");
let generatedCards = [];
albumIcon.addEventListener("click", function () {
  if (album.style.display === "none") {
    album.style.display = "block";
  } else {
    album.style.display = "none";
  }
});
function randomNumber(min, max) {
  return Math.ceil(Math.random() * (max - min) + min);
}

function openBooster() {
  //clear previous cards
  cardDiv.innerHTML = "";
  generatedCards = [];
  //generate 3 cards
  for (let i = 0; i < 3; i++) {
    let num = randomNumber(1, 155);
    if (i == 2) {
      num = randomNumber(1, 196);
    }
    generatedCards.push(num);
    document.getElementById("card-" + num).style.opacity = "1";
    let cardImg = document.createElement("img");

    cardImg.src = "kartt/" + num.toString() + ".jpg";

    cardDiv.appendChild(cardImg);
    // zoom-in on card
    cardImg.addEventListener("click", function () {
      if (cardImg.style.transform === "scale(2)") {
        cardImg.style.transform = "scale(1)";
        cardImg.style.zIndex = 0;
      } else {
        cardImg.style.transform = "scale(2)";
        cardImg.style.zIndex = 2;
        cardImg.style.position = "relative";
      }
    });
    if (num >= 186) {
      audio.play();
    }
  }
}
for (let i = 1; i <= 196; i++) {
  let imeg = document.createElement("img");
  imeg.src = "kartt/" + i + ".jpg";
  imeg.id = "card-" + i;
  album.appendChild(imeg);
  imeg.style.opacity = "0.1";
}
booster.addEventListener("click", openBooster);
