class MovingPlatform extends Platform {
    constructor(x, y) {
        super(x, y);
        this.speed = random([-1.5, 1.5]); // Speed of movement and random direction
        this.range = 70; // Range of movement
        this.minX = max(0, x - this.range);
        this.maxX = min(width - this.width, x + this.range);
    }

    update() {
        this.x += this.speed;
        if (this.x < this.minX || this.x > this.maxX) {
            this.speed *= -1;
        }
    }
    
    //Making the moving platforms blue
    draw() {
    push();
    noStroke();
    fill(50, 100, 150, 55);
    rect(this.x + 5, this.y + 8, this.width, this.height, 7);

    stroke(30);
    strokeWeight(2);
    fill(90, 150, 220);
    rect(this.x, this.y, this.width, this.height, 6);

    noStroke();
    fill(170, 210, 250);
    rect(this.x + 5, this.y + 3, this.width - 10, 4, 3);
    pop();
  }
}