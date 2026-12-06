let platforms = [];
let scrollSpeed = 1;
let groundY = 500;

function setup() {
    createCanvas(450, 600);
   platforms.push({x: 150, y: 400, w: 80});
  
   for (let i = 1; i < 9; i++) {
        platforms.push({x: random(0, width - 50),
             y: 400 - i * 80, w: 80});
         }
    platforms[3].speedX =2;
    platforms[5].speedX =-2;
    platforms[7].speedX =1.5;
   }

function draw() {
    
    background(185,242,214);
    if (groundY < height) {
    fill(52, 111, 81);
    noStroke();
    rect(0, groundY, 450, 200);
    groundY += scrollSpeed;
    }
   
   
    

    for (let rock of platforms) {
        drawRock(rock.x, rock.y, rock.w);
        rock.y += scrollSpeed;

        if (rock.y >= height) {
            rock.y -= platforms.length *80;
            rock.x = random(0, width - rock.w);
        }
        if (rock.speedX) {
            let nextX = rock.x + rock.speedX;
            if (nextX < 0 || nextX + rock.w > width) {
                rock.speedX = -rock.speedX;
            }
            rock.x += rock.speedX;
        }
    }

function drawRock(x, y, w) {
    noStroke();
    fill("#626B70");
    rect(x, y + 3, w, 16, 5);
        fill("#538348");
        rect(x, y, w, 6, 3);}
}
