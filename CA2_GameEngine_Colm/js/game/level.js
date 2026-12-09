import Game from "../engine/game.js";
import Player from "../game/player.js";
import Confiner from "../engine/confiner.js";
import Platform from "../game/platform.js";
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
        let bgImg = new Image();
        bgImg.src = "./resources/images/....png";
        let bg = new Background(0,0,);
        this.player = new Player(0, 0, Images.player);
        let bottom = this.canvas.height;
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, this.canvas.height, 3000, this.canvas.height);
        
        let pauseButton = new Button(this.canvas.width - 120, 10, 100, 20, 'yellow', "Pause");
        this.addGameObject(pauseButton);
        
        let platforms = [
            //x, y, width, height, colour , image
            new Platform(0, bottom - 160, 300, 20, 'brown', Images.tile),
            new Platform(450, bottom - 20, 400, 20, 'brown', Images.tile),
            new Platform(0, bottom - 600, 200, 20, 'brown', Images.tile),
            new Platform(500, bottom - 400, 200, 20, 'brown', Images.tile)
        ];
        
        for(const p of platforms){
            this.addGameObject(p);
        }
        
        let collectibles = [
            new Collectible(180, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(170, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(160, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(150, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(140, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(130, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(120, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(110, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(100, bottom - 650, 30, 30, 'yellow', Images.collectible),
            new Collectible(90, bottom - 650, 30, 30, 'yellow', Images.collectible)
        ];
        
        for(const c of collectibles){
            this.addGameObject(c);
        }
        
        let enemies = [
            new Enemy(180, bottom - 300, 35, 50, Images.enemy, 45),
            new Enemy(380, bottom - 300, 35, 50, Images.enemy, 45),
            new Enemy(400, bottom - 300, 35, 50, Images.enemy, 45)
        ];
        
        for(const e of enemies){
            this.addGameObject(e);
        }
        
        this.addGameObject(new Checkpoint(600, bottom - 240, 30, 50, Images.checkpoint));
        this.addGameObject(new Checkpoint(600, bottom - 290, 30, 50, Images.checkpoint));
        this.addGameObject(new PlayerUI(10,10));
        this.addGameObject(this.player);
    }
}

export default Level;
