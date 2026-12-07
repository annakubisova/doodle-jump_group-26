class BreakingPlatform extends Platform {
  constructor(x, y) {
    super(x, y);
    this.isBroken = false;
    this.fallSpeed = 0;
  }

  update() {
    if (this.isBroken) {
      this.fallSpeed += 0.4;
      this.y += this.fallSpeed;
    }
  }

  canBeLandedOn() {
    return !this.isBroken;
  }

  onLand(character) {
    character.jump();
    this.isBroken = true;
  }

  draw() {
    push();
    noStroke();
    fill(100, 70, 40, 55);
    rect(this.x + 5, this.y + 8, this.width, this.height, 7);

    stroke(30);
    strokeWeight(2);
    fill(170, 120, 70);
    rect(this.x, this.y, this.width, this.height, 6);

    stroke(110, 75, 45);
    strokeWeight(2);
    line(this.x + 30, this.y + 2, this.x + 25, this.y + 7);
    line(this.x + 25, this.y + 7, this.x + 34, this.y + 12);
    line(this.x + 58, this.y + 3, this.x + 53, this.y + 8);
    pop();
  }
}
