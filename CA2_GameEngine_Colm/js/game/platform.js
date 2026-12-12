import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js";

class Platform extends GameObject{
    constructor(x, y, width, height, colour , image){
        super(x, y);
        this.addComponent(new HorizontalTileRenderer(colour, width, height, image));
        this.addComponent(new Physics({x:0, y:-100}, {x:0, y:0}, {x:0, y:0}));
        this.tag = "platform";
        this.timer1 = 0;
        this.moveTime1 = 1;
    }
    
    update(deltaTime){
        
    }
}

export default Platform;