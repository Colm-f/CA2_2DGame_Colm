import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Level from "./level.js";
class Button extends GameObject
{
    constructor(x, y, w, h, col, text){
        super(x, y);
        this.width = w;
        this.height = h;
        this.color = col;
        this.text = text;
        this.addComponent(new Renderer(w, h));
        this.handler = this.click.bind(this);
        document.addEventListener('click', this.handler, false);
    }

    draw(ctx){
        ctx.fillStyle = this.color;
        ctx.fillRect(this.game.camera.x + this.x, this.game.camera.y + this.y, this.width, this.height);
        ctx.textAlign = "center";
        ctx.font = "20px serif";
        ctx.fillStyle = "black";
        ctx.fillText(this.text, this.game.camera.x + this.x + this.width / 2, this.game.camera.y + this.y + 15);
    }
    
    click() {
        let rect = this.game.canvas.getBoundingClientRect();
        let width = this.width;
        let height = this.height;
        let clientx = event.clientX - rect.left;
        let clienty = event.clientY - rect.top;

        if(clientx >= this.x && clientx <= this.x + width && clienty >= this.y && clienty <= this.y + height)
        {
            if(this.text === "Start" || this.text === "Try Again?")
            {
                let level = new Level('gameCanvas');
                level.start();
                document.removeEventListener('click', this.handler, false);
            }
            else if(this.text === "Pause")
            {
                this.game.pauseGame();
            }
        }
    }
}

export default Button;