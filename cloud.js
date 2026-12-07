class Cloud {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = random(0.5, 1);
    this.speed = random(0.15, 0.4);

    this.bumps = [
      [-30, 15, 50],
      [0, 0, 70],
      [45, -20, 80],
      [95, -10, 75],
      [130, 10, 55],
      [55, 20, 90],
    ];

    this.scribbles = [];
    for (let i = 0; i < 30; i++) {
      const x1 = random(-25, 125);
      const y1 = random(-25, 25);
      this.scribbles.push([x1, y1, x1 + random(-15, 15), y1 + random(-25, 25)]);
    }
  }

  update() {
    this.x += this.speed;
    if (this.x - 60 * this.size > width) {
      this.x = -160 * this.size;
    }
  }

  scroll(shift) {
    this.y += shift * 0.3;
    if (this.y - 70 * this.size > height) {
      this.y = random(-150, -80);
      this.x = random(width);
    }
  }

  draw() {
    push();
    translate(this.x, this.y);
    scale(this.size);

    stroke(20, 140, 230);
    strokeWeight(5);
    fill(175, 220, 250);
    for (let bump of this.bumps) {
      circle(bump[0], bump[1], bump[2]);
    }

    noStroke();
    for (let bump of this.bumps) {
      circle(bump[0], bump[1], bump[2] - 5);
    }

    stroke(120, 190, 245);
    strokeWeight(1.5);
    for (let s of this.scribbles) {
      line(s[0], s[1], s[2], s[3]);
    }

    pop();
  }
}
