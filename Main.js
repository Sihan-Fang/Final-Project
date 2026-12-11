import { character } from "./Character1.js";
import { platform1 } from "./platform1.js";
import { StartButton } from "./button.js";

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
    angel = new character();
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

        textSize(36);
        text("Game Over", width / 2, height / 2 - 25);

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
    } else if (gameOver) {
        restartGame();
    }
}
