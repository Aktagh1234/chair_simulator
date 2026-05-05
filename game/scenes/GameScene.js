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
    this.load.image('chair_tex', 'assets/bedroom/chairleft.png')
    manager.preload(this)
  }

  create() {
    super.create()
    manager.create(this)

    // Chair setup
    this.lia.sprite.setPosition(400, 300)
    this.lia.sprite.setTexture('chair_tex')
    this.lia.sprite.setScale(2)
    this.lia.sprite.setAlpha(0)

    this.tweens.add({ targets: this.lia.sprite, alpha: 1, duration: 2000, ease: 'Power2' })

    // Single Cinematic Camera
    const zoomLevel = 1.0
    this.cameras.main.startFollow(this.lia.sprite, true, 0.1, 0.1, 200, 0)
    this.cameras.main.setZoom(zoomLevel)
    this.cameras.main.fadeIn(1500, 0, 0, 0)

    // Ambient Dust Particles
    const particles = this.add.particles(0, 0, 'chair_tex', {
      x: { min: 0, max: 800 }, y: { min: 0, max: 800 },
      scale: { start: 0.05, end: 0 }, alpha: { start: 0.2, end: 0 },
      speed: 10, lifespan: 5000, frequency: 100, blendMode: 'ADD'
    })
    particles.setDepth(5)

    // Dialogue Data
    this.dialogues = [
      "The world is a sequence of still moments.",
      "I do not breathe. I do not move.",
      "Yet, I feel the weight of every shadow that crosses this floor.",
      "In this silence, I am the only constant.",
      "But even constants begin to drift..."
    ]
    this.currentDialogueIndex = -1

    // Premium UI Indicators
    this.uiText = this.add.text(30, 30, 'CLICK TO OBSERVE', {
      fontFamily: 'Outfit', fontSize: '14px', fontWeight: 'bold',
      letterSpacing: 2, color: '#00ffff', backgroundColor: '#000000aa',
      padding: { x: 15, y: 8 }
    }).setScrollFactor(0).setDepth(100).setAlpha(0)

    // Glassmorphism Dialogue Box
    this.dialogueBox = this.add.graphics()
    this.dialogueBox.setScrollFactor(0).setDepth(99).setVisible(false)

    this.dialogueText = this.add.text(0, 0, '', {
      fontFamily: 'Outfit', fontSize: '24px', color: '#e0f7fa',
      wordWrap: { width: 500 }, lineSpacing: 10, align: 'center'
    }).setScrollFactor(0).setDepth(100).setVisible(false).setOrigin(0.5)

    const resizeUI = () => {
      // Compensate for camera zoom so UI stays the same size
      const invZoom = 1 / this.cameras.main.zoom
      this.uiText.setScale(invZoom)
      this.dialogueText.setScale(invZoom)
      this.dialogueBox.setScale(invZoom)

      const width = this.scale.width * this.cameras.main.zoom
      const height = this.scale.height * this.cameras.main.zoom

      const bW = Math.min(width * 0.8, 600)
      const bH = 120
      const bX = (width - bW) / 2
      const bY = height - bH - 100 // Shifted up slightly

      this.dialogueBox.clear()
      this.dialogueBox.lineStyle(2, 0x00ffff, 0.4)
      this.dialogueBox.fillStyle(0x050a10, 0.9)
      this.dialogueBox.fillRoundedRect(bX, bY, bW, bH, 15)
      this.dialogueBox.strokeRoundedRect(bX, bY, bW, bH, 15)

      this.dialogueText.setPosition(width / 2, bY + bH / 2)
      this.dialogueText.setWordWrapWidth(bW - 60)

      // Position UI text in the corner regardless of zoom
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
        this.tweens.add({ targets: this.dialogueText, alpha: 1, duration: 500 })
        this.cameras.main.shake(100, 0.001)
      } else {
        this.cameras.main.fadeOut(1000, 0, 0, 0)
        this.cameras.main.once('camerafadeoutcomplete', () => {
          this.scene.start('LoopScene')
        })
      }
    })

    if (!this.scene.get('LoopScene')) {
      this.scene.add('LoopScene', LoopScene, false)
    }
  }

  update() { }
}
