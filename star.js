class Star extends PowerUp {
  constructor(x, y, size = 26) {
    super(x, y, size, size);

    this.spikes = [];
    for (let i = 0; i < 7; i++) {
      this.spikes.push(random(0.75, 1));
    }
  }

  canActivate(character) {
    return character.isFalling();
  }

  apply(character) {
    character.superJump();
  }

  draw() {
    const radius = this.width / 2;
    const pulse = 1 + sin(frameCount * 0.12) * 0.08;

    push();
    translate(this.x + radius, this.y + radius);
    rotate(frameCount * 0.02);
    scale(pulse);

    noStroke();
    fill(255, 220, 40, 45);
    circle(0, 0, radius * 2.8);
    fill(255, 255, 210, 90);
    circle(0, 0, radius * 2.1);

    fill(255, 250, 130);
    this.drawShape(radius);
    fill(255, 185, 0);
    this.drawShape(radius * 0.82);

    noStroke();
    fill(255, 255, 255, 225);
    circle(-radius * 0.18, -radius * 0.3, radius * 0.28);
    circle(radius * 0.58, -radius * 0.72, radius * 0.12);

    pop();
  }

  drawShape(radius) {
    const count = this.spikes.length;
    beginShape();
    for (let i = 0; i < count; i++) {
      const angle = (TWO_PI / count) * i;
      const between = angle + PI / count;
      const spike = radius * this.spikes[i];
      vertex(cos(angle) * spike, sin(angle) * spike);
      vertex(cos(between) * radius * 0.25, sin(between) * radius * 0.25);
    }
    endShape(CLOSE);
  }
}
