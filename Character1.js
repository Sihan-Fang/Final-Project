let characterX = 200;
let characterY = 220;
let moveSpeed = 5;

let velocityY = -12;
let gravity = 0.4;
let jumpPower = -12;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(240);

  // 持续左右移动
  if (keyIsDown(LEFT_ARROW)) {
    characterX -= moveSpeed;
  }

  if (keyIsDown(RIGHT_ARROW)) {
    characterX += moveSpeed;
  }

  // 限制左右边界
  characterX = constrain(characterX, 80, 320);

  // 记录角色移动前的位置
  let previousCharacterY = characterY;

  // 重力影响速度
  velocityY += gravity;

  // 根据速度改变角色位置
  characterY += velocityY;

  // 临时地面
  if (characterY >= 320) {
    characterY = 320;
    velocityY = 0;
  }

  //缩小角色
  push();
  scale(0.5);
  drawCharacter(characterX, characterY);
  pop();
}

function drawCharacter(x, y) {
  // 翅膀
  fill(255);
  stroke(104, 153, 252);
  strokeWeight(2);

  ellipse(x - 80, y - 15, 75, 25);
  ellipse(x + 80, y - 15, 75, 25);

  ellipse(x - 75, y, 55, 20);
  ellipse(x + 75, y, 55, 20);

  ellipse(x - 60, y + 10, 45, 15);
  ellipse(x + 60, y + 10, 45, 15);

  // 天使环
  noFill();
  stroke(255, 215, 0);
  strokeWeight(4);
  ellipse(x, y - 60, 60, 20);

  // Draw the body
  stroke(104, 153, 252);
  strokeWeight(3);
  fill(109, 200, 230);

  beginShape();
  // 起点
  vertex(x - 75, y + 40);

  // 上弧线
  bezierVertex(x - 75, y - 70, x + 75, y - 70, x + 75, y + 40);

  // 下弧线
  bezierVertex(x + 75, y + 65, x - 75, y + 65, x - 75, y + 40);

  endShape(CLOSE);

  // 眼睛
  fill(104, 153, 252);
  noStroke();
  ellipse(x - 20, y, 18, 36);
  ellipse(x + 20, y, 18, 36);

  fill(129, 224, 252);
  ellipse(x - 20, y, 15, 33);
  ellipse(x + 20, y, 15, 33);

  fill(255);
  ellipse(x - 20, y, 12, 30);
  ellipse(x + 20, y, 12, 30);
}
