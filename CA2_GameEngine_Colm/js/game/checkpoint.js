import GameObject from "../engine/gameobject.js";
import Physics from "../engine/physics.js";
import Renderer from "../engine/renderer.js";

class Checkpoint extends GameObject{
    constructor(x,y,w,h,img){
        super(x,y);
        this.addComponent(new Physics({x:0,y:-100},{x:0,y:0},{x:0,y:0}));
        this.addComponent(new Renderer('gold', w, h, img));
        
        this.timer1 = 0;
        this.moveTime1 = 1;
    }
    
    update(deltaTime){
        let physics = this.getComponent(Physics);
        let player = this.game.gameObjects.filter(obj => obj.tag === "player")[0];
        
        if(physics.isColliding(player.getComponent(Physics))){
            player.setCheckpoint({x: this.x, y: this.y});
            this.getComponent(Renderer).image.src = "./resources/images/Loli_1_V2.png";
        }
        
        this.timer1 += deltaTime;
        if(this.timer1 > this.moveTime1){
            const physics = this.getComponent(Physics);
            physics.velocity.y *= -1;
            this.timer1 = 0;
        }
        
        super.update(deltaTime);
    }
}

export default Checkpoint;