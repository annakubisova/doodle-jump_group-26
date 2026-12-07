class Spring extends PowerUp {
  constructor(x, y) {
    super(x, y, 16, 12);
  }

  canActivate(character) {
    return character.isFalling();
  }

  apply(character) {
    character.superJump();
  }

  draw() {
    stroke(30);
    strokeWeight(2);
    fill(200);
    rect(this.x, this.y, this.width, this.height);
  }
}
