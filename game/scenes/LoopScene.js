import { Scene, manager } from '@tialops/maki'

export default class LoopScene extends Scene {
  constructor() {
    super('LoopScene')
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

    // Lock camera to chair and add a surreal tint for the loop
    this.cameras.main.startFollow(this.lia.sprite)
    this.cameras.main.setBackgroundColor('#440000') // Dark red tint
    
    // Optional: Add a visual effect to the camera
    this.cameras.main.setRenderToTexture('pipeline')
    // A quick hack for a visual difference in the loop is a tint overlay
    const overlay = this.add.rectangle(0, 0, 4000, 4000, 0xff0000, 0.15)
    overlay.setDepth(90)

    // Dialogue Data for the loop
    this.dialogues = [
      "I am here again.",
      "The walls seem closer.",
      "Time is a flat circle.",
      "I am a chair."
    ];
    this.currentDialogueIndex = -1;

    // UI Indicators
    this.uiText = this.add.text(20, 20, 'Left Click: Observe | Wait 10s or Finish Dialogue to wake up', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#ffaaaa',
      backgroundColor: '#00000088',
      padding: { x: 10, y: 5 }
    });
    this.uiText.setScrollFactor(0); // Lock to screen
    this.uiText.setDepth(100);

    // Create Dialogue UI (Fixed to Camera)
    this.dialogueBox = this.add.graphics();
    this.dialogueBox.setScrollFactor(0);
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
      this.dialogueBox.fillStyle(0x330000, 0.9); // Dark red box
      this.dialogueBox.fillRoundedRect(boxX, boxY, boxWidth, boxHeight, 10);
      
      this.dialogueText.setPosition(boxX + 20, boxY + 20);
    };

    resizeUI();
    this.scale.on('resize', resizeUI);

    // Interaction trigger to cycle dialogues
    this.input.on('pointerdown', () => {
      this.currentDialogueIndex++;
      
      if (this.currentDialogueIndex < this.dialogues.length) {
        this.dialogueBox.setVisible(true);
        this.dialogueText.setVisible(true);
        this.dialogueText.setText(this.dialogues[this.currentDialogueIndex]);
      } else {
        // Dialogue finished, transition back to GameScene
        console.log("Waking up...");
        this.scene.start('GameScene');
      }
    })

    this.physics.add.collider(
      this.lia.sprite,
      manager.getWallGroup(this, 'default_map')
    )

    // Timer-based transition back (10 seconds)
    this.time.delayedCall(10000, () => {
      console.log("Time shifted automatically back to reality...");
      this.scene.start('GameScene');
    });
  }

  update() {
    // Disable movement
  }
}
