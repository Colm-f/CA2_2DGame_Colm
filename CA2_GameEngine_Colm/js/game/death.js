import Game from "../engine/game.js";
import Button from "../game/button.js";
import {Images} from "../engine/resources.js";
import Background from "../game/background.js";

class Death extends Game{
    constructor(canvasName){
        super(canvasName);
        let bg = new Background(0, 0, this.canvas.width, this.canvas.height, Images.deathScreen);
        this.addGameObject(bg);
        let start = new Button(this.canvas.width / 2, this.canvas.height / 2, 100, 40, 'green', "Try Again?");
        this.camera.target = start;
        this.addGameObject(start);
        
    }
}

export default Death;