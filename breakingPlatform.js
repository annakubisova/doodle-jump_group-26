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
    stroke(30);
    strokeWeight(2);
    fill(170, 120, 70);
    rect(this.x, this.y, this.width, this.height, 6);
  }
}
