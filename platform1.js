let platforms = [];
let groundY = 500;
let playerY = 400;

const branchNumbers = [2, 6];
function draw() {
    background(185, 242, 214);
    drawPlatforms();           
}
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



function drawRock(x, y, w) {
    noStroke();
    fill("#626B70");
    rect(x, y + 3, w, 16, 5);

    fill("#538348");
    rect(x, y, w, 6, 3);}
    
    

    function drawPlatforms() {
    let scrollAmount = 0;

    if (playerY < height / 2) {
        scrollAmount = height / 2 - playerY;
        playerY = height / 2;
    }
 
    

    for (let rock of platforms) {
        rock.y += scrollAmount;

        // 平台滚出底部后，回到上方
        if (rock.y >= height) {
            rock.y -= platforms.length * 80;
            rock.w = 80;  // 断掉的树枝到下一轮才重新出现
            rock.x = random(0, width - rock.w);
        }

        if (rock.isBranch) {
            if (rock.w > 0) {
                noStroke();
                fill(130, 85, 45);
                rect(rock.x, rock.y, rock.w, 8, 4);
            }
        } else {
            drawRock(rock.x, rock.y, rock.w);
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
