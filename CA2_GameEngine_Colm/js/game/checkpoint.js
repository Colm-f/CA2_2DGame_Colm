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
    
    update(){
        let physics = this.getComponent(Physics);
        let player = this.game.gameObjects.filter(obj => obj.tag === "player")[0];
        
        //after player collides with the checkpoint, it changes to another image to show that it has been utilized
        if(physics.isColliding(player.getComponent(Physics))){
            player.setCheckpoint({x: this.x, y: this.y});
            this.getComponent(Renderer).image.src = "./resources/images/checkpoint2.png";
        }
    }
}

export default Checkpoint;