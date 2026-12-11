export class StartButton {
    constructor() {
        this.x = 175;
        this.y = 275;
        this.w = 100;
        this.h = 50;
    }

    // 画出蓝色按钮和 Start 文字
    show() {
        noStroke();
        fill(100, 200, 255);
        rect(this.x, this.y, this.w, this.h, 12);

        fill(50);
        textAlign(CENTER, CENTER);
        textSize(20);
        text("Start", this.x + this.w / 2, this.y + this.h / 2);
    }

    // 检查鼠标是否点在按钮里面
    isClicked(mx, my) {
        return mx >= this.x && mx <= this.x + this.w &&
               my >= this.y && my <= this.y + this.h;
    }
}