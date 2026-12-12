import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Input from "../engine/input.js";
import Physics from "../engine/physics.js";
import ParticleSystem from "../engine/particleSystem.js";
import PlayerUI from "../game/playerUI.js";
import Projectile from "../game/projectile.js";
import {Images} from "../engine/resources.js";
import Death from "../game/death.js";
import MovingPlatform from "../game/movingPlatform.js";

class Player extends GameObject{
    constructor(x, y, image = null, lives){
        super(x, y);
        this.addComponent(new Renderer('blue', 60, 60, image));
        this.addComponent(new Input());
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0}));//uses default value for gravity now
        this.direction = -1;
        
        this.isOnPlatform = false;
        this.jumpForce = 350;
        this.isJumping = false;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.score = 0;
        this.lives = 3;
        this.tag = "player";
        this.lastStart = {x:x ,y:y};
        this.fireCoolDown = 0.5;
        this.fireCount = 0;
        this.speed = 200;
        this.orbs = 0;
    }
    
    update(deltaTime){
        this.fireCount -= deltaTime;
        let input = this.getComponent(Input);
        let physics = this.getComponent(Physics);
        let renderer = this.getComponent(Renderer);
        if(input.isKeyDown("ArrowLeft") || input.isKeyDown('KeyA')){
            physics.velocity.x = -this.speed;
            this.direction = 1;
        }
        else if(input.isKeyDown("ArrowRight" || input.isKeyDown('KeyD'))){
            physics.velocity.x = this.speed;
            this.direction = -1;
        }
        else{
            physics.velocity.x = 0;
        }
        
        if(input.isKeyDown("Space") || input.isKeyDown("ArrowUp") && this.isOnPlatform){
            this.startJump();
        }
        if(this.isJumping){
            this.updateJump(deltaTime);
        }
        
        if(input.isKeyDown("Enter")){
            this.fire();
        }
        
        let platforms = this.game.gameObjects.filter((obj) => obj.tag === "platform");
        
        let movingPlatforms = this.game.gameObjects.filter((obj) => obj.tag === "movingPlatform");
        
        for(const p of platforms){
            if(physics.isColliding(p.getComponent(Physics))){
                if(!this.isJumping){
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = p.y - renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }
        
        //different loop for moving platforms, which are a different class from normal platforms
        for(const mp of movingPlatforms){
            if(physics.isColliding(mp.getComponent(Physics))){
                if(!this.isJumping){
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = mp.y - renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }
        
        this.checkCollectibles();
        super.update(deltaTime);
    }
    
    //when enter is pressed, the player fires a projectile which can damage enemies
    fire(){
        if(this.fireCount <= 0){
            let rend = this.getComponent(Renderer);
            let x = this.x + rend.width / 2;
            let y = this.y + rend.height / 2;
            let p = new Projectile(x,y,this.direction*-1,25,10,Images.projectile);
            this.game.addGameObject(p);
            this.fireCount = this.fireCoolDown;
        }
    }
    
    checkCollectibles(){
        const physics = this.getComponent(Physics);
        let collectibles = this.game.gameObjects.filter (obj => obj.tag === "collectible");
        for(const c of collectibles){
            if(physics.isColliding(c.getComponent(Physics))){
                let ps = new ParticleSystem(c.x, c.y, 'yellow', 200, 7, 1);
                this.game.addGameObject(ps);
                this.game.removeGameObject(c);
                this.score += 1;
                console.log(this.score);
            }
        }
    }
    
    startJump(){
        if(this.isOnPlatform){
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }
    
    updateJump(deltaTime){
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer < 0 || this.getComponent(Physics).velocity.y > 0){
            this.isJumping = false;
        }
    }
    
    collideWithEnemy(){
        this.lives--;
        this.x = this.lastStart.x;
        this.y = this.lastStart.y;
        
        if(this.lives <= 0){
            this.die();
        }
    }
    
    //when players lives are at 0, death screen shows (does not work)
    die(){
        let dead = new Death('gameCanvas');
        dead.start();
        document.removeEventListener('click', this.handler, false);
    }
    
    setCheckpoint(lastPoint){
        this.lastStart = lastPoint;
        console.log("Checkpoint");
    }
}

export default Player;