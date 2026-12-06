export { LevelManager, shelfA, ground, groundA, groundB, wallA, wallB };

let shelfA, ground, groundA, groundB, wallA, wallB;



class LevelManager {

  items = [];
  shelves = [];

  ball = null;

  

  constructor() {

    world.gravity.y = 10;

    this.ball = new Sprite();
    this.ball.diameter = 50;
    this.ball.img = ':)';

    let shelfA = new Sprite();
    shelfA.x = 120;
    shelfA.width = 280;
    shelfA.physics = STATIC;
    shelfA.stroke = '';
    shelfA.strokeWeight = 0;
    shelfA.fill = '#00000000';
    shelfA.img = load('assets/images/Top-shelf.png')

    ground = new Sprite();
    ground.fill = 'brown';
    ground.y = 300;
    ground.width = 1920 + 48;
    ground.physics = STATIC;
    ground.stroke = 'black';
    ground.strokeWeight = 1;

    wallA = new Sprite();
    wallA.w = 40;
    wallA.h = 3240;
    wallA.x = -700 - 24;
    wallA.y = -1080;
    wallA.physics = STATIC;

    wallB = new Sprite();
    wallB.w = 40;
    wallB.h = 3240;
    wallB.x = 700 + 24;
    wallB.y = -1080;
    wallB.physics = STATIC;

  }

  addShelf() {

  }
  
}