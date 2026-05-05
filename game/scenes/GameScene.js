import { Scene, manager } from '@tialops/maki'
import LoopScene from './LoopScene.js'

export default class GameScene extends Scene {
  constructor() {
    super('GameScene')
  }

  preload() {
    this._makiPlayers = []
    super.preload()

    this.lia = this.maki.player('lia')
    manager.map(this, 'default_map')
    manager.preload(this)
  }

  create() {
    super.create()
    manager.create(this)

    // Chair position (center)
    this.lia.sprite.setPosition(400, 400)

    // Lock camera to chair
    this.cameras.main.startFollow(this.lia.sprite)

    // Dialogue Data
    this.dialogues = [
      "The room is quiet.",
      "Too quiet.",
      "I am a chair.",
      "I can only observe.",
      "Wait... something is shifting."
    ];
    this.currentDialogueIndex = -1;

    // UI Indicators
    this.uiText = this.add.text(20, 20, 'Left Click: Observe | Wait 15s or Finish Dialogue to Loop', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#aaaaaa',
      backgroundColor: '#00000088',
      padding: { x: 10, y: 5 }
    });
    this.uiText.setScrollFactor(0); // Lock to screen
    this.uiText.setDepth(100);

    // Create Dialogue UI (Fixed to Camera)
    this.dialogueBox = this.add.graphics();
    this.dialogueBox.setScrollFactor(0); // Lock to screen
    this.dialogueBox.setDepth(99);
    this.dialogueBox.setVisible(false);

    this.dialogueText = this.add.text(0, 0, '', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
      wordWrap: { width: 560 }
    });
    this.dialogueText.setScrollFactor(0);
    this.dialogueText.setDepth(100);
    this.dialogueText.setVisible(false);

    // Function to reposition UI based on screen size
    const resizeUI = () => {
      const width = this.cameras.main.width;
      const height = this.cameras.main.height;
      const boxWidth = 600;
      const boxHeight = 100;
      const boxX = (width - boxWidth) / 2;
      const boxY = height - boxHeight - 50;

      this.dialogueBox.clear();
      this.dialogueBox.fillStyle(0x000000, 0.8);
      this.dialogueBox.fillRoundedRect(boxX, boxY, boxWidth, boxHeight, 10);
      
      this.dialogueText.setPosition(boxX + 20, boxY + 20);
    };

    // Initial positioning and listen for resize
    resizeUI();
    this.scale.on('resize', resizeUI);

    // Interaction trigger to cycle dialogues
    this.input.on('pointerdown', () => {
      this.currentDialogueIndex++;
      
      if (this.currentDialogueIndex < this.dialogues.length) {
        // Show next dialogue
        this.dialogueBox.setVisible(true);
        this.dialogueText.setVisible(true);
        this.dialogueText.setText(this.dialogues[this.currentDialogueIndex]);
      } else {
        // Dialogue finished, transition to LoopScene!
        this.dialogueBox.setVisible(false);
        this.dialogueText.setVisible(false);
        this.currentDialogueIndex = -1;
        
        console.log("Interaction transition triggered!");
        this.scene.start('LoopScene');
      }
    })

    this.physics.add.collider(
      this.lia.sprite,
      manager.getWallGroup(this, 'default_map')
    )

    if (!this.scene.get('LoopScene')) {
      this.scene.add('LoopScene', LoopScene, false)
    }

    // Timer-based transition (automatically switches after 15 seconds)
    this.time.delayedCall(15000, () => {
      console.log("Time shifted automatically...");
      this.scene.start('LoopScene');
    });
  }

  update() {
    // Disable movement
    // this.maki.move(this.lia)
  }
}
