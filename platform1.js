let platforms = [];
let groundY = 500;
let playerY = 400;


const branchNumbers = [2, 6];
const halfBody = 20;


export class platform1 {
    constructor() {
        setupPlatforms();
    }
    show() {
        drawPlatforms();
    }
        followPlayer(playerY) {
        playerY = playerY;

        if (playerY < height / 2) {
            return height / 2;
        }

        return playerY;
    }

    checkLanding(x, oldFeet, newFeet) {
        for (let rock of platforms) {
            // 身体右侧越过平台左边，身体左侧还没离开平台右边
            let overlaps = x + halfBody >= rock.x &&
                           x - halfBody <= rock.x + rock.w;

            // 角色正在下落，而且脚底刚好经过平台顶面
            let landsOnTop = newFeet > oldFeet &&
                             oldFeet <= rock.y &&
                             newFeet >= rock.y;

            if (rock.w > 0 && overlaps && landsOnTop) {
                if (rock.isBranch) {
                    rock.w = 0;
                    return null;
                }

                return rock.y;
            }
        }

        return null;
    }
}

function setupPlatforms() {
    platforms = [];
    playerY = 400;
    groundY = 500;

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
 
    groundY += scrollAmount

    if (groundY < height){
        noStroke();
        fill("#538348");
        rect(0, groundY, width, height - groundY);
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
