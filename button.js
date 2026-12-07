function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(185, 242, 214);

  //rectangle button
  fill(100, 200, 255);
  rect(150, 150, 100, 50);

  //button text
  fill(50);
  textAlign(CENTER, CENTER);
  text("Start", 200, 175);
}

function mousePressed() {
  if (mouseX > 150 && mouseX < 250 && mouseY > 150 && mouseY < 200) {
    console.log("Button clicked!");
  }
}