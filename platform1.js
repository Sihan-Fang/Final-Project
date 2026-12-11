let platforms = [];
let groundY = 500;
let playerY = 400;

//Store the branch indices
const branchNumbers = [2, 6];
//for collision detection
const halfBody = 20;

//Define and export the platform1 class
export class platform1 {
  constructor() {
    setupPlatforms();
  }

//Define a method that the main program can call to display
  show() {
    drawPlatforms();
  }

//Define a method that takes the player's vertical position as its parameter y
  followPlayer(y) {
//Save the incoming position so the scrolling distance can be calculated later
    playerY = y;

    if (y < height / 2) {
      return height / 2;
    }

    return y;
  }
//Define collision using the player's centre x and the feet's y-coordinates before and after movement.
  checkLanding(x, oldFeet, newFeet) {
    for (let rock of platforms) {
      let overlaps = x + halfBody >= rock.x && x - halfBody <= rock.x + rock.w;

//Check whether the player's feet cross the top of the platform while moving down.
//Declare the Boolean variable landsOnTop. Its expression continues on the next line.
      let landsOnTop =
        newFeet > oldFeet && oldFeet <= rock.y && newFeet >= rock.y;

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

//Use the array method push() to add the first platform object
  platforms.push({ x: 150, y: 400, w: 80 });

  for (let i = 1; i < 9; i++) {
    platforms.push({ x: random(0, width - 100), y: 400 - i * 80, w: 80 });
  }

  platforms[3].speedX = 2;
  platforms[5].speedX = -2;
  platforms[7].speedX = 1.5;

  for (let i of branchNumbers) {
    platforms[i].isBranch = true;
  }
}

function drawRock(x, y, w) {
  noStroke();
  fill("#626B70");
  rect(x, y + 3, w, 16, 5);

  fill("#538348");
  rect(x, y, w, 6, 3);
}

function drawPlatforms() {
  let scrollAmount = 0;

  if (playerY < height / 2) {
    scrollAmount = height / 2 - playerY;
    playerY = height / 2;
  }

//Add the scrolling distance to the ground's y-coordinate
  groundY += scrollAmount;

  if (groundY < height) {
    noStroke();
    fill("#538348");
    rect(0, groundY, width, height - groundY);
  }

//Loop through the array to update and draw each platform.
  for (let rock of platforms) {
    rock.y += scrollAmount;

//Once the platform's top reaches or passes the bottom of the canvas, move that same platform back up for reuse.
    if (rock.y >= height) {
      rock.y -= platforms.length * 80;
      rock.w = 80; 
//Restore the platform width to 80
      rock.x = random(0, width - rock.w);
    }

    if (rock.isBranch) {
//Draw the branch only if its width is greater than 0, so broken branches are skipped.
      if (rock.w > 0) {
        noStroke();
        fill(130, 85, 45);
        rect(rock.x, rock.y, rock.w, 8, 4);
      }
    } else {
//Call the rock drawing function with the current platform's x, y, and width as arguments.
      drawRock(rock.x, rock.y, rock.w);
    }

    if (rock.speedX) {
      let nextX = rock.x + rock.speedX;

      if (nextX < 0 || nextX + rock.w > width) {
        rock.speedX = -rock.speedX;
      }

//Update the horizontal position using the resulting speed.
      rock.x += rock.speedX;
    }
  }
}
