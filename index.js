

// Home Score
let homeCount = document.getElementById('home-score');
let homeScore = 0;

function increaseHome(points) {
    homeScore += points;
    homeCount.innerText = homeScore;
    updateLeader();
}

// Guest Score

let guestCount = document.getElementById('guest-score');
let guestScore = 0;

function increaseGuest(points) {
    guestScore += points;
    guestCount.innerText = guestScore;
    updateLeader();
}

let currentLeader = null;
function updateLeader() {
  const homeEl = document.getElementById("home-score");
  const guestEl = document.getElementById("guest-score");
  let newLeader = null;

  if (homeScore > guestScore) {
    newLeader = "home";
  } else if (guestScore > homeScore) {
    newLeader = "guest";
  }

  if (newLeader !== currentLeader) {
    if (newLeader === "home") {
      homeEl.classList.add("leader");
      guestEl.classList.remove("leader");
      showConfetti("home");
    } else if (newLeader === "guest") {
      guestEl.classList.add("leader");
      homeEl.classList.remove("leader");
      showConfetti("guest");
    } else {
      homeEl.classList.remove("leader");
      guestEl.classList.remove("leader");
    }
    currentLeader = newLeader;
  }
}


//  show Confetti

function showConfetti(side) {
  const x = side === "home" ? 0.25 : 0.75;

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x: x, y: 0.6 }
  });
}