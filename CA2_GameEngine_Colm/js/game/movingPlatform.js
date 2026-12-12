import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js";

class MovingPlatform extends GameObject{
    constructor(x, y, width, height, colour , image){
        super(x, y);
        this.addComponent(new HorizontalTileRenderer(colour, width, height, image));
        this.addComponent(new Physics({x:0, y:-100}, {x:0, y:0}, {x:0, y:0}));
        this.tag = "movingPlatform";
        this.timer1 = 0;
        this.moveTime1 = 1;
    }
    
    //similar to how the collectibles move up and down, but with more speed
    update(deltaTime){
        this.timer1 += deltaTime;
        if(this.timer1 > this.moveTime1){
            const physics = this.getComponent(Physics);
            physics.velocity.y *= -1;
            this.timer1 = 0;
        }
        
        super.update(deltaTime);
    }
}

export default MovingPlatform;