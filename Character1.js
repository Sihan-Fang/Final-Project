export class Character {
  constructor() {
    this.footOffset = 59 * 0.3;
    this.x = 190;
    this.y = 400 - this.footOffset;

    this.velocityY = -12;

    this.moveSpeed = 5;
    this.gravity = 0.55;
    this.jumpPower = -12;
  }

  show(plat) {
    // 左右移动
    if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.moveSpeed;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.moveSpeed;
    }

    // 限制左右边界
    this.x = constrain(this.x, 37.5, width - 37.5);

    // 纪录移动前的脚底位置
    let oldFeet = this.y + this.footOffset;

    // 重力影响速度
    this.velocityY += this.gravity;

    // 根据速度改变角色位置
    this.y += this.velocityY;

    // 纪录移动后的脚底位置
    let newFeet = this.y + this.footOffset;

    // 检查是否落在平台上
    let landingY = plat.checkLanding(this.x, oldFeet, newFeet);

    if (landingY !== null) {
      this.y = landingY - this.footOffset;
      this.velocityY = this.jumpPower;
    }

    // 跳过画布中线时，平台向下滚动
    this.y = plat.followPlayer(this.y);

    // 缩小角色
    push();
    translate(this.x, this.y);
    scale(0.35);
    translate(-this.x, -this.y);

    // 翅膀
    fill(255);
    stroke(104, 153, 252);
    strokeWeight(2);

    ellipse(this.x - 80, this.y - 15, 75, 25);
    ellipse(this.x + 80, this.y - 15, 75, 25);

    ellipse(this.x - 75, this.y, 55, 20);
    ellipse(this.x + 75, this.y, 55, 20);

    ellipse(this.x - 60, this.y + 10, 45, 15);
    ellipse(this.x + 60, this.y + 10, 45, 15);

    // 天使环
    noFill();
    stroke(255, 215, 0);
    strokeWeight(4);
    ellipse(this.x, this.y - 60, 60, 20);

    // 身体
    stroke(104, 153, 252);
    strokeWeight(3);
    fill(109, 200, 230);

    beginShape();
    // 起点
    vertex(this.x - 75, this.y + 40);

    // 上弧线
    bezierVertex(
      this.x - 75,
      this.y - 70,
      this.x + 75,
      this.y - 70,
      this.x + 75,
      this.y + 40,
    );

    // 下弧线
    bezierVertex(
      this.x + 75,
      this.y + 65,
      this.x - 75,
      this.y + 65,
      this.x - 75,
      this.y + 40,
    );

    endShape(CLOSE);

    // 眼睛
    fill(104, 153, 252);
    noStroke();
    ellipse(this.x - 20, this.y, 18, 36);
    ellipse(this.x + 20, this.y, 18, 36);

    fill(129, 224, 252);
    ellipse(this.x - 20, this.y, 15, 33);
    ellipse(this.x + 20, this.y, 15, 33);

    fill(255);
    ellipse(this.x - 20, this.y, 12, 30);
    ellipse(this.x + 20, this.y, 12, 30);
    fill(255);
    ellipse(this.x - 20, this.y, 12, 30);
    ellipse(this.x + 20, this.y, 12, 30);

    pop(); // 角色画完，恢复画布坐标
  }
}
