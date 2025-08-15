// AI Chat GPT
const ball = document.getElementById("ball");
const paddle = document.getElementById("paddle");
const gameScore = document.getElementById("score");
const leftBtn = document.getElementById("leftBtn");
const rightBtn = document.getElementById("rightBtn");

let ballX = 200;
let ballY = 0;
let paddleX = 160;
let score = 0;

const paddleWidth = 80;
const ballWidth = 20;

let ballSpeedX = 3; // horizontal speed
let ballSpeedY = 5; // vertical speed

// Move paddle with keyboard
document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" && paddleX > 0) {
    paddleX -= 30; // faster paddle
  } else if (event.key === "ArrowRight" && paddleX < 400 - paddleWidth) {
    paddleX += 30;
  }
  paddle.style.left = paddleX + "px";
});

// Move paddle with mobile buttons
leftBtn.addEventListener("click", () => {
  if (paddleX > 0) {
    paddleX -= 30;
    paddle.style.left = paddleX + "px";
  }
});

rightBtn.addEventListener("click", () => {
  if (paddleX < 400 - paddleWidth) {
    paddleX += 30;
    paddle.style.left = paddleX + "px";
  }
});

// Main Game Loop
function gameLoop() {
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Ball movement
  ball.style.left = ballX + "px";
  ball.style.top = ballY + "px";

  // Bounce off walls
  if (ballX <= 0 || ballX + ballWidth >= 400) {
    ballSpeedX *= -1;
  }

  // Bounce off top
  if (ballY <= 0) {
    ballSpeedY *= -1;
  }

  // Collision detection: ball hits paddle
  if (
    ballY + ballWidth >= 480 &&
    ballX + ballWidth > paddleX &&
    ballX < paddleX + paddleWidth
  ) {
    score++;
    gameScore.textContent = `Score: ${score}`;
    ballSpeedY *= -1; // bounce up
  }

  // Game over if ball hits bottom
  if (ballY > 500) {
    clearInterval(loop);
    if (confirm(`Game Over! Your Score: ${score}\nPlay again?`)) {
      restartGame();
    }
  }
}

function restartGame() {
  score = 0;
  gameScore.textContent = `Score: ${score}`;
  ballX = 200;
  ballY = 0;
  ballSpeedX = 3;
  ballSpeedY = 5;
  paddleX = 160;
  paddle.style.left = paddleX + "px";
  loop = setInterval(gameLoop, 20);
}

let loop = setInterval(gameLoop, 20);
