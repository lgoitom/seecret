const candles = document.querySelectorAll(".candle");
const checkLit = new Map();

function getRandomColor() {
  const colors = ["#ff6347", "#ffa500", "#32cd32", "#1e90ff", "#ff69b4"];
  return colors[Math.floor(Math.random() * colors.length)];
}
function confettiFalling() {
  const confettiWrapper = document.querySelector(".confetti-wrapper");

  for (let i = 0; i < 50; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti-piece");
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.setProperty("--fall-duration", `${Math.random() * 3 + 3}s`);
    confetti.style.setProperty("--confetti-color", getRandomColor());
    confettiWrapper.appendChild(confetti);
  }
}

function isCandleLit() {
  let isAllLit = true;
  candles.forEach((candle) => {
    if (!checkLit.get(candle)) {
      isAllLit = false;
    }
  });
  var x = document.getElementById("message");
  var i = document.getElementById("instruction");
  var l = document.querySelector(".letter");
  if (isAllLit) {
    i.style.display = "none";
    x.play();
    confettiFalling();
    setTimeout(() => {
      l.style.display = "flex";
      l.offsetHeight;
      l.style.animation = "mymove 3s forwards";
    }, 7000);
  }
}

candles.forEach((candle) => {
  checkLit.set(candle, false);
  let isLit = checkLit.get(candle);

  candle.addEventListener("click", () => {
    const flame = candle.querySelector(".flame");
    const puff = candle.querySelector(".puff");
    const puffExpand = candle.querySelector(".puffExpand");
    const puffFade = candle.querySelector(".puffFade");

    if (isLit) {
      flame.style.display = "none";
      puff.style.opacity = "0.7";
      puffExpand.beginElement();
      puffFade.beginElement();
      setTimeout(() => {
        puff.style.opacity = "0";
        puff.setAttribute("r", "5");
      }, 1000);
    } else {
      flame.style.display = "block";
      puff.style.opacity = "0";
    }

    checkLit.set(candle, !isLit);
    isCandleLit();
  });
});
