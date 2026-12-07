class Platform {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = 80;
    this.height = 15;
  }

  update() {
    // Base platform does not move, so no update logic here
  }

  canBeLandedOn() {
    return true;
  }

  onLand(character) {
    character.jump();
  }

  draw() {
    push();
    noStroke();
    fill(60, 120, 70, 55);
    rect(this.x + 5, this.y + 8, this.width, this.height, 7);

    stroke(30);
    strokeWeight(2);
    fill(120, 190, 90);
    rect(this.x, this.y, this.width, this.height, 6);

    noStroke();
    fill(190, 225, 150);
    rect(this.x + 5, this.y + 3, this.width - 10, 4, 3);
    pop();
  }
}
