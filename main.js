const START = "start";
const PLAYING = "playing";
const GAME_OVER = "gameOver";

const SCROLL_LINE = 250;

let gameState = START;
let character;
let platforms = [];
let powerUps = [];
let score = 0;
let highScore = 0;

function setup() {
  createCanvas(800, 600);
}

function draw() {
  background(250, 245, 230);

  if (gameState === START) {
    drawStartScreen();
  } else if (gameState === PLAYING) {
    updateGame();
    drawGame();
    drawScore();
  } else if (gameState === GAME_OVER) {
    drawGameOverScreen();
  }
}

function resetGame() {
  character = new Character(width / 2 - 23, 450);
  platforms = [];
  powerUps = [];
  score = 0;

  platforms.push(new Platform(width / 2 - 40, 560));
  generatePlatforms();

  character.jump();
}

function endGame() {
  gameState = GAME_OVER;
  if (score > highScore) {
    highScore = score;
  }
}

function keyPressed() {
  if (key === " " && gameState !== PLAYING) {
    resetGame();
    gameState = PLAYING;
  }
}

function updateGame() {
  character.update();

  for (let powerUp of powerUps) {
    powerUp.tryCollect(character);
  }

  for (let platform of platforms) {
    platform.update();
    if (platform.canBeLandedOn() && character.landsOn(platform)) {
      platform.onLand(character);
    }
  }

  scrollWorld();
  removeOffscreenObjects();
  generatePlatforms();

  if (character.hasFallenOff()) {
    endGame();
  }
}

// Instead of letting the character leave the top, move everything else down
function scrollWorld() {
  if (character.y < SCROLL_LINE) {
    const shift = SCROLL_LINE - character.y;
    character.y = SCROLL_LINE;

    for (let platform of platforms) {
      platform.y += shift;
    }
    for (let powerUp of powerUps) {
      powerUp.y += shift;
    }

    score += floor(shift);
  }
}

// Loop backwards so splice doesn't skip any items
function removeOffscreenObjects() {
  for (let i = platforms.length - 1; i >= 0; i--) {
    if (platforms[i].y > height) {
      platforms.splice(i, 1);
    }
  }
  for (let i = powerUps.length - 1; i >= 0; i--) {
    if (powerUps[i].y > height || powerUps[i].isUsed) {
      powerUps.splice(i, 1);
    }
  }
}

// Makes the game endless
function generatePlatforms() {
  let highest = platforms[platforms.length - 1];

  while (highest.y > -height) {
    const y = highest.y - random(60, 110);
    const x = constrain(highest.x + random(-180, 180), 0, width - 80);

    if (random(1) < 0.25) {
      const breakingY = (highest.y + y) / 2;
      platforms.push(new BreakingPlatform(random(width - 80), breakingY));
    }

    const platform = createRandomPlatform(x, y);
    platforms.push(platform);
    highest = platform;
  }
}

// Picks a random platform type and sometimes adds a power-up on normal platforms
function createRandomPlatform(x, y) {
  const roll = random(1);

  if (roll < 0.15) {
    return new BreakingPlatform(x, y);
  }
  if (roll < 0.4) {
    return new MovingPlatform(x, y);
  }

  if (roll < 0.45) {
    powerUps.push(new Spring(x + 32, y - 12));
  } else if (roll < 0.47) {
    powerUps.push(new Rocket(x + 30, y - 40));
  }
  return new Platform(x, y);
}

function drawGame() {
  for (let platform of platforms) {
    platform.draw();
  }
  for (let powerUp of powerUps) {
    powerUp.draw();
  }
  character.draw();
}

function drawStartScreen() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(64);
  text("Doodle Jump", width / 2, 200);

  textSize(24);
  text("Move with the arrow keys or A / D", width / 2, 300);
  text("Press SPACE to start", width / 2, 350);
}

function drawGameOverScreen() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(64);
  text("Game Over", width / 2, 200);

  textSize(32);
  text("Score: " + score, width / 2, 290);
  text("Best: " + highScore, width / 2, 340);

  textSize(24);
  text("Press SPACE to play again", width / 2, 420);
}

function drawScore() {
  fill(30);
  noStroke();
  textAlign(LEFT, TOP);
  textSize(28);
  text(score, 20, 20);
}
