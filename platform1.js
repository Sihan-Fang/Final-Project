let platforms = [];

function setup() {
    createCanvas(450, 700);
   platforms.push({x: 150, y: 400, w: 80});
   platforms.push({x: 260, y: 310, w: 70});
}

function draw() {
    background(185,242,214);
    fill(52, 111, 81);
    noStroke();
    rect(0,500,450,200);
    for (let rock of platforms) {
        drawRock(rock.x, rock.y, rock.w);
    }
    
function drawRock(x, y, w) {
    noStroke();
    fill("#626B70");
    rect(x, y + 3, w, 16, 5);
        fill("#538348");
        rect(x, y, w, 6, 3);}
}
