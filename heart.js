class Heart extends PowerUp {
  constructor(x, y) {
    super(x, y, 36, 34);
  }

  apply(character) {
    character.startFlying();
  }

  draw() {
    const bob = sin(frameCount * 0.05) * 3;
    const beat = 1 + sin(frameCount * 0.15) * 0.1;

    push();
    translate(this.x + this.width / 2, this.y + this.height / 2 + bob);
    scale(beat);

    noStroke();
    fill(255, 90, 145, 45);
    circle(0, 0, 48);
    fill(255, 255, 255, 130 + sin(frameCount * 0.2) * 60);
    circle(-12, -15, 5);

    stroke(30);
    strokeWeight(2.5);
    fill(255, 100, 150);
    this.drawShape(26);

    noStroke();
    fill(255, 255, 255, 220);
    ellipse(-7, -6, 9, 6);
    ellipse(2, -13, 4, 3);

    pop();
  }

  drawShape(size) {
    beginShape();
    vertex(0, size * 0.45);
    bezierVertex(
      -size * 0.9,
      -size * 0.1,
      -size * 0.45,
      -size * 0.75,
      0,
      -size * 0.3,
    );
    bezierVertex(
      size * 0.45,
      -size * 0.75,
      size * 0.9,
      -size * 0.1,
      0,
      size * 0.45,
    );
    endShape(CLOSE);
  }
}
