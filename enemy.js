class Enemy {
  constructor(y) {
    this.y = y;
    this.width = 48;
    this.height = 36;
    const speed = random(1.5, 2.2); 

    if (random(1) < 0.5) {
      this.x = -this.width / 2;
      this.velocityX = speed;
    } else {
      this.x = width + this.width / 2;
      this.velocityX = -speed;
    }
  }

  update() {
    this.x += this.velocityX;
  }

  hits(character) {
    const hitboxWidth = this.width * 0.75;
    const hitboxHeight = this.height * 0.7;
    return (
      character.x < this.x + hitboxWidth / 2 &&
      character.x + character.width > this.x - hitboxWidth / 2 &&
      character.y < this.y + hitboxHeight / 2 &&
      character.y + character.height > this.y - hitboxHeight / 2
    );
  }

  hasLeftScreen() {
    if (this.velocityX > 0) {
      return this.x - this.width / 2 > width;
    } else {
      return this.x + this.width / 2 < 0;
    }
  }

  draw() {
    const direction = this.velocityX < 0 ? -1 : 1;
    const flap = sin(frameCount * 0.35) * 0.35;

    push();
    translate(this.x, this.y);
    scale(direction, 1);

    noStroke();
    fill(60, 70, 90, 35);
    ellipse(0, 17, 34, 7);

    stroke(45, 48, 65);
    strokeWeight(2);
    fill(110, 125, 165);
    triangle(-15, 2, -25, -5, -21, 8);

    fill(115, 135, 180);
    ellipse(0, 2, 34, 24);
    ellipse(10, -6, 19, 19);

    push();
    translate(-2, -1);
    rotate(flap);
    fill(85, 105, 155);
    ellipse(-2, -8, 22, 13);
    pop();

    noStroke();
    fill(255, 190, 70);
    triangle(18, -6, 29, -2, 18, 0);

    stroke(45, 48, 65);
    strokeWeight(1.5);
    fill(255);
    circle(13, -9, 7);
    noStroke();
    fill(35);
    circle(15, -9, 3);

    pop();
  }
}
