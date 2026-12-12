import Game from "../engine/game.js";
import Player from "../game/player.js";
import Confiner from "../engine/confiner.js";
import Platform from "../game/platform.js";
import MovingPlatform from "../game/movingPlatform.js";
import {Images} from "../engine/resources.js";
import Collectible from "../game/collectible.js";
import Enemy from "../game/enemy.js";
import PlayerUI from "../game/playerUI.js";
import Checkpoint from "../game/checkpoint.js";
import Button from "../game/button.js";
import Background from "../game/background.js";

class Level extends Game{
    constructor(canvasName){
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.background);
        this.addGameObject(bg);
        this.player = new Player(0, 0, Images.player);
        let bottom = this.canvas.height;
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);
        
        let pauseButton = new Button(this.canvas.width - 120, 10, 100, 20, 'yellow', "Pause");
        this.addGameObject(pauseButton);
        
        let platforms = [
            //x, y, width, height, colour , image
            new Platform(0, bottom - 160, 300, 20, 'brown', Images.tile),
            new Platform(0, bottom - 600, 200, 20, 'brown', Images.tile),
            new Platform(0, bottom - 20, 650, 20, 'brown', Images.tile),
            new Platform(1000, bottom - 450, 350, 20, 'brown', Images.tile),
            new Platform(1100, bottom - 20, 500, 20, 'brown', Images.tile),
            new Platform(2400, bottom - 20, 500, 20, 'brown', Images.tile)
        ];
        
        let movingPlatforms = [
            new MovingPlatform(700, bottom - 180, 200, 20, 'brown', Images.tile),
            new MovingPlatform(1500, bottom - 600, 100, 20, 'brown', Images.tile),
            new MovingPlatform(2000, bottom - 600, 100, 20, 'brown', Images.tile),
            new MovingPlatform(2500, bottom - 600, 50, 20, 'brown', Images.tile)
        ];
        
        for(const p of platforms){
            this.addGameObject(p);
        }
        
        for(const mp of movingPlatforms){
            this.addGameObject(mp);
        }
        
        let collectibles = [
            new Collectible(120, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(80, bottom - 180, 30, 30, 'yellow', Images.collectible),
            new Collectible(110, bottom - 60, 30, 30, 'yellow', Images.collectible),
            new Collectible(750, bottom - 265, 30, 30, 'yellow', Images.collectible),
            
            new Collectible(1200, bottom - 500, 30, 30, 'yellow', Images.collectible),
            new Collectible(1250, bottom - 500, 30, 30, 'yellow', Images.collectible),
            new Collectible(1300, bottom - 500, 30, 30, 'yellow', Images.collectible),
            
            new Collectible(110, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(100, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(90, bottom - 650, 30, 30, 'yellow', Images.collectible)
        ];
        
        for(const c of collectibles){
            this.addGameObject(c);
        }
        
        let enemies = [
            new Enemy(180, bottom - 300, 35, 50, Images.enemy, 45),
            new Enemy(1100, bottom - 500, 35, 50, Images.enemy, 45),
            new Enemy(400, bottom - 300, 35, 50, Images.enemy, 45)
        ];
        
        for(const e of enemies){
            this.addGameObject(e);
        }
        
        this.addGameObject(new Checkpoint(1300, bottom - 80, 60, 60, Images.checkpoint));
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
    }
    
    
}

export default Level;
