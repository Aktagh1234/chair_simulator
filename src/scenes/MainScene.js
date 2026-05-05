import { Scene } from '@tialops/maki';

export default class MainScene extends Scene {
    constructor() {
        super('MainScene');
    }

    preload() {
        super.preload();
        // Preload 'lia' from the official Maki assets CDN
        this.load.spritesheet('lia', 'https://unpkg.com/@tialops/maki@1.1.0/assets/sprites/lia.png', { 
            frameWidth: 32, 
            frameHeight: 32 
        });
    }

    create() {
        super.create();

        // Background color
        this.cameras.main.setBackgroundColor('#2d2d2d');

        // Add a title
        this.add.text(400, 50, 'Chair Simulator', {
            fontSize: '32px',
            fill: '#ffffff',
            fontFamily: 'Outfit'
        }).setOrigin(0.5);

        // Add the Maki player
        this.player = this.maki.player('lia');
        this.player.sprite.setCollideWorldBounds(true);
        
        this.add.text(400, 550, 'Use Arrow Keys to Move', {
            fontSize: '18px',
            fill: '#aaaaaa'
        }).setOrigin(0.5);
    }

    update() {
        super.update();
        
        if (this.player && this.maki) {
            this.maki.move(this.player);
        }
    }
}
