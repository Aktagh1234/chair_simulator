import { Scene, manager } from '@tialops/maki'
import FinalScene from './FinalScene.js'

export default class LoopScene extends Scene {
  constructor() {
    super('LoopScene')
  }

  preload() {
    this._makiPlayers = []
    super.preload()
    this.lia = this.maki.player('lia')
    manager.map(this, 'loop_map')
    this.load.image('chair_tex', 'assets/bedroom/chairleft.png')
    manager.preload(this)
  }

  create() {
    super.create()
    manager.create(this)

    // Chair setup
    this.lia.sprite.setPosition(500, 300)
    this.lia.sprite.setTexture('chair_tex')
    this.lia.sprite.setScale(2)
    this.lia.sprite.setTint(0xffaaaa)

    // Single Cinematic Camera
    const zoomLevel = 1.0
    this.cameras.main.startFollow(this.lia.sprite, true, 0.1, 0.1, 200, 0)
    this.cameras.main.setZoom(zoomLevel)
    this.cameras.main.setBackgroundColor('#1a0000')
    this.cameras.main.fadeIn(2000, 40, 0, 0)
    
    // Ambient Particles
    const particles = this.add.particles(0, 0, 'chair_tex', {
      x: { min: 0, max: 800 }, y: { min: 0, max: 800 },
      scale: { start: 0.1, end: 0 }, alpha: { start: 0.4, end: 0 },
      tint: 0x990000, speed: 20, lifespan: 3000, frequency: 50, blendMode: 'MULTIPLY'
    })
    particles.setDepth(5)

    // Dialogue Data
    this.dialogues = [
      "The cycle is tightening.",
      "The wood groans under an invisible weight.",
      "I am becoming part of the floor... part of the dust.",
      "If I splinter, will anyone hear?",
      "The end is near. I can feel the threads snapping."
    ]
    this.currentDialogueIndex = -1

    // Premium UI Indicators
    this.uiText = this.add.text(30, 30, 'THE CYCLE CONTINUES', {
      fontFamily: 'Outfit', fontSize: '14px', fontWeight: 'bold',
      letterSpacing: 3, color: '#ff4444', backgroundColor: '#000000aa',
      padding: { x: 15, y: 8 }
    }).setScrollFactor(0).setDepth(100).setAlpha(0.6)

    // Glassmorphism Dialogue Box
    this.dialogueBox = this.add.graphics()
    this.dialogueBox.setScrollFactor(0).setDepth(99).setVisible(false)

    this.dialogueText = this.add.text(0, 0, '', {
      fontFamily: 'Outfit', fontSize: '24px', color: '#ffcccc',
      wordWrap: { width: 500 }, lineSpacing: 10, align: 'center'
    }).setScrollFactor(0).setDepth(100).setVisible(false).setOrigin(0.5)

    const resizeUI = () => {
      const invZoom = 1 / this.cameras.main.zoom
      this.uiText.setScale(invZoom)
      this.dialogueText.setScale(invZoom)
      this.dialogueBox.setScale(invZoom)

      const width = this.scale.width * this.cameras.main.zoom
      const height = this.scale.height * this.cameras.main.zoom
      
      const bW = Math.min(width * 0.8, 600)
      const bH = 120
      const bX = (width - bW) / 2
      const bY = height - bH - 100

      this.dialogueBox.clear()
      this.dialogueBox.lineStyle(2, 0xff0000, 0.4)
      this.dialogueBox.fillStyle(0x1a0505, 0.9)
      this.dialogueBox.fillRoundedRect(bX, bY, bW, bH, 15)
      this.dialogueBox.strokeRoundedRect(bX, bY, bW, bH, 15)
      
      this.dialogueText.setPosition(width / 2, bY + bH / 2)
      this.dialogueText.setWordWrapWidth(bW - 60)
      this.uiText.setPosition(30 * invZoom, 30 * invZoom)
    }

    resizeUI()
    this.scale.on('resize', resizeUI)

    this.input.on('pointerdown', () => {
      this.currentDialogueIndex++
      if (this.currentDialogueIndex < this.dialogues.length) {
        this.dialogueBox.setVisible(true)
        this.dialogueText.setVisible(true).setAlpha(0)
        this.dialogueText.setText(this.dialogues[this.currentDialogueIndex])
        this.tweens.add({ targets: this.dialogueText, alpha: 1, duration: 400 })
        this.cameras.main.shake(150, 0.003)
      } else {
        this.cameras.main.fadeOut(1500, 0, 0, 0)
        this.cameras.main.once('camerafadeoutcomplete', () => {
          this.scene.start('FinalScene')
        })
      }
    })

    if (!this.scene.get('FinalScene')) {
      this.scene.add('FinalScene', FinalScene, false)
    }
  }

  update() {}
}
