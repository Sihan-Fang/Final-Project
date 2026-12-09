let platforms = [];
let groundY = 500;
let playerY = 400;

const branchNumbers = [2, 6];

function setup() {
    createCanvas(450, 600);
    platforms = [];
    playerY = 400;

   platforms.push({x: 150, y: 400, w: 80});
  
   for (let i = 1; i < 9; i++) {
        platforms.push({x: random(0, width - 100),
             y: 400 - i * 80, w: 80});
         }

    platforms[3].speedX =2;
    platforms[5].speedX =-2;
    platforms[7].speedX =1.5;

   for (let i of branchNumbers) {
    platforms[i].isBranch = true;
   }
  }

function draw() {
    
    background(185,242,214);

function drawRock(x, y, w) {

    noStroke();
    fill("#626B70");
    rect(x, y + 3, w, 16, 5);
        fill("#538348");
        rect(x, y, w, 6, 3);}
    
    

    let scrollAmount = 0;
    if (playerY < height / 2) {
        scrollAmount = height / 2 - playerY;
        playerY = height / 2;
    }
 
            

    if (groundY < height) {
    fill(52, 111, 81);
    noStroke();
    rect(0, groundY, 450, 200);
    groundY += scrollAmount;
    }
   
   
    

    for (let rock of platforms) {
        if (rock == platforms[2]) {
    if (rock.w > 0) {
        noStroke();
        fill(130, 85, 45);
        rect(rock.x, rock.y, rock.w, 8, 4);
    }
} else {
    drawRock(rock.x, rock.y, rock.w);
}
        rock.y += scrollAmount;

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
}