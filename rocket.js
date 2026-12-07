class Rocket extends PowerUp {
  constructor(x, y) {
    super(x, y, 20, 30);
  }

  apply(character) {
    character.startRocket();
  }

  draw() {
    stroke(30);
    strokeWeight(2);
    fill(230, 60, 60);
    rect(this.x, this.y, this.width, this.height, 4);
  }
}
