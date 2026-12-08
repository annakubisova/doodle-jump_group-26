const START = "start";
const PLAYING = "playing";
const GAME_OVER = "gameOver";

const SCROLL_LINE = 250;
const STAR_SCORES = [1000, 3000, 6000];

let gameState = START;
let character;
let platforms = [];
let powerUps = [];
let enemies = [];
let clouds = [];
let nextEnemySpawnFrame = 0;
let score = 0;
let highScore = 0;
let gameOverFrame = 0;
let titleStars = [];

function drawSky() {
  noStroke();
  for (let y = 0; y < height; y += 4) {
    const amount = y / height;
    const r = lerp(255, 226, amount);
    const g = lerp(248, 241, amount);
    const b = lerp(240, 220, amount);
    fill(r, g, b);
    rect(0, y, width, 4);
  }

  fill(255, 255, 255, 35);
  circle(width * 0.15, 95, 220);
  circle(width * 0.82, 190, 180);
}

function setup() {
  createCanvas(800, 600);
  pixelDensity(2);

  for (let i = 0; i < 5; i++) {
    clouds.push(new Cloud(random(width), random(height)));
  }

  titleStars.push(new Star(40, 70, 70));
  titleStars.push(new Star(690, 60, 60));
}

function draw() {
  drawSky();

  for (let cloud of clouds) {
    cloud.update();
    cloud.draw();
  }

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
  enemies = [];
  score = 0;
  nextEnemySpawnFrame = frameCount + floor(random(180, 300));

  platforms.push(new Platform(width / 2 - 40, 560));
  generatePlatforms();

  character.jump();
}

function endGame() {
  gameState = GAME_OVER;
  gameOverFrame = frameCount;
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

  for (let enemy of enemies) {
    enemy.update();
    if (enemy.hits(character)) {
      endGame();
      return;
    }
  }

  if (frameCount >= nextEnemySpawnFrame && enemies.length < 2) {
    enemies.push(new Enemy(random(50, width - 50), random(70, height - 70)));
    nextEnemySpawnFrame = frameCount + floor(random(210, 360));
  }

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
    for (let cloud of clouds) {
      cloud.scroll(shift);
    }
    for (let enemy of enemies) {
      enemy.y += shift;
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
  enemies = enemies.filter((enemy) => enemy.y < height + enemy.height && !enemy.hasLeftScreen());
}

// Makes the game endless
function generatePlatforms() {
  let highest = platforms[platforms.length - 1];

  while (highest.y > -height) {
    const y = highest.y - random(60, 110);
    const x = constrain(highest.x + random(-150, 150), 0, width - 80);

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

  if (roll < 0.3) {
    return new MovingPlatform(x, y);
  }

  if (roll < 0.36) {
    powerUps.push(new Star(x + 19, y - 40, 42));
  } else if (roll < 0.38) {
    powerUps.push(new Heart(x + 22, y - 52));
  }
  return new Platform(x, y);
}

function drawGame() {
  for (let platform of platforms) {
    platform.draw();
  }
  for (let enemy of enemies) {
    enemy.draw();
  }
  for (let powerUp of powerUps) {
    powerUp.draw();
  }
  character.draw();
}

function drawBox(x, y, w, h) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(0, 0, 0, 40);
  rect(x + 5, y + 6, w, h, 20);
  stroke(30);
  strokeWeight(3);
  fill(255);
  rect(x, y, w, h, 20);
  pop();
}

function drawOutlinedText(message, x, y, size, textColour) {
  textSize(size);
  noStroke();
  fill(0, 0, 0, 50);
  text(message, x + 4, y + 5);
  stroke(30);
  strokeWeight(size / 12);
  fill(textColour);
  text(message, x, y);
}

function drawScoreStar(x, y, size, isEarned) {
  push();
  translate(x, y);
  stroke(30);
  strokeWeight(3);
  if (isEarned) {
    fill(255, 205, 0);
  } else {
    fill(215);
  }

  beginShape();
  for (let i = 0; i < 10; i++) {
    const angle = -HALF_PI + (PI / 5) * i;
    const radius = i % 2 === 0 ? size * 0.45 : size * 0.18;
    vertex(cos(angle) * radius, sin(angle) * radius);
  }
  endShape(CLOSE);
  pop();
}

function drawStartScreen() {
  push();
  textFont("Fredoka");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  for (let star of titleStars) {
    star.draw();
  }

  // Title that floats up and down
  const titleY = 130 + sin(frameCount * 0.05) * 6;
  drawOutlinedText("Doodle Jump", width / 2, titleY, 90, color(255, 170, 60));

  // Instructions in a box
  drawBox(width / 2, 360, 460, 190);
  noStroke();
  fill(30);
  textStyle(NORMAL);
  textSize(24);
  text("Move with the arrow keys or A / D", width / 2, 300);
  text("Land on platforms and don't fall!", width / 2, 335);

  // Fades in and out, so it catches the eye
  textStyle(BOLD);
  fill(230, 60, 60, 150 + sin(frameCount * 0.1) * 105);
  textSize(30);
  text("Press SPACE to start", width / 2, 405);
  pop();
}

function drawGameOverScreen() {
  push();
  textFont("Fredoka");
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  drawBox(width / 2, 340, 440, 300);

  // Three stars pop in one after the other. The middle one is bigger and higher.
  for (let i = 0; i < 3; i++) {
    const framesVisible = frameCount - gameOverFrame - 20 - i * 15;
    if (framesVisible > 0) {
      const grow = min(framesVisible / 10, 1);
      const x = width / 2 + (i - 1) * 100;
      const y = i === 1 ? 115 : 140;
      const size = (i === 1 ? 50 : 38) * grow;
      drawScoreStar(x, y, size, score >= STAR_SCORES[i]);
    }
  }

  drawOutlinedText("Game Over", width / 2, 250, 64, color(230, 60, 60));

  noStroke();
  fill(30);
  textSize(36);
  text("Score: " + score, width / 2, 320);

  textStyle(NORMAL);
  fill(110);
  textSize(24);
  text("Best: " + highScore, width / 2, 362);

  if (score === highScore && score > 0) {
    textStyle(BOLD);
    fill(255, 150, 0);
    text("New record!", width / 2, 395);
  }

  textStyle(BOLD);
  fill(30, 30, 30, 150 + sin(frameCount * 0.1) * 105);
  textSize(24);
  text("Press SPACE to play again", width / 2, 445);
  pop();
}

// Score in the top left corner, white with a dark outline
function drawScore() {
  push();
  textFont("Fredoka");
  textStyle(BOLD);
  textAlign(LEFT, TOP);
  drawOutlinedText(score, 20, 22, 36, color(255));
  pop();
}
