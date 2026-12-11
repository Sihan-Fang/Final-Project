import { StartButton } from "./button.js";
import { platform1 } from "./platform1.js";
import { Character } from "./Character1.js";

let angel;
let gamePlatform;
let startButton;

let gameStarted = false;
let gameOver = false;

function setup() {
  createCanvas(450, 600);
  startButton = new StartButton();
}

function restartGame() {
  angel = new Character();
  gamePlatform = new platform1();

  gameStarted = true;
  gameOver = false;
}

function draw() {
  background(185, 242, 214);

  // 开始页面
  if (!gameStarted) {
    startButton.show();
    return;
  }

  // 结束页面
  if (gameOver) {
    noStroke();
    fill(45, 70, 65);
    textAlign(CENTER, CENTER);

    textSize(30);
    text("Game Over", width / 2, height / 2 - 45);

    fill(100, 200, 255);
    rect( width / 2 - 85, height / 2 - 5, 170, 50, 12);
    fill(300);
    textSize(18);
    text("Click to restart", width / 2, height / 2 + 20);
    return;
  }

  // 游戏进行中
  gamePlatform.show();
  angel.show(gamePlatform);

  // 连角色头顶的光环都掉出画面时，游戏结束
  if (angel.y - 22 > height) {
    gameOver = true;
  }
}

function mousePressed() {
  if (!gameStarted) {
    if (startButton.isClicked(mouseX, mouseY)) {
      restartGame();
    }
  } else if (gameOver &&
    mouseX >= width / 2 - 85 && mouseX <= width / 2 + 85 &&
    mouseY >= height / 2 - 5 && mouseY <= height / 2 + 45) {
    restartGame();
  }
}
