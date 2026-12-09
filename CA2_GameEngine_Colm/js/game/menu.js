import Game from "../engine/game.js";
import Button from "../game/button.js";

class Menu extends Game{
    constructor(canvasName){
        super(canvasName);
        let start = new Button(0, 0, 100, 40, 'yellow', "Start");
        this.camera.target = start;
        this.addGameObject(start);
    }
}

export default Menu;