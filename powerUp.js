class PowerUp {
  constructor(x, y, w, h) {
    this.x = x;
    this.y = y;
    this.width = w;
    this.height = h;
    this.isUsed = false;
  }

  tryCollect(character) {
    if (
      !this.isUsed &&
      this.canActivate(character) &&
      this.touches(character)
    ) {
      this.apply(character);
      this.isUsed = true;
    }
  }

  touches(character) {
    return (
      character.x < this.x + this.width &&
      character.x + character.width > this.x &&
      character.y < this.y + this.height &&
      character.y + character.height > this.y
    );
  }

  canActivate(character) {
    return true;
  }

  apply(character) {}

  draw() {}
}
