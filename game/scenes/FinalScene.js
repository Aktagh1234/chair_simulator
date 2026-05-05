import { Scene, manager } from '@tialops/maki'

export default class FinalScene extends Scene {
  constructor() {
    super('FinalScene')
  }

  preload() {
    this._makiPlayers = []
    super.preload()
    this.lia = this.maki.player('lia')
    manager.map(this, 'final_map')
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

    // Stark Camera
    this.cameras.main.startFollow(this.lia.sprite, true, 0.1, 0.1, 200, 0)
    this.cameras.main.setZoom(1.0)
    this.cameras.main.setBackgroundColor('#000000')
    this.cameras.main.fadeIn(3000, 255, 255, 255)

    const { width, height } = this.cameras.main

    // Title Text
    this.title = this.add.text(width / 2, height / 2 - 120, 'THE CYCLE ENDS', {
      fontFamily: 'Outfit',
      fontSize: '48px',
      fontWeight: '700',
      letterSpacing: 10,
      color: '#ffffff'
    }).setOrigin(0.5).setScrollFactor(0).setAlpha(0)

    this.tweens.add({
      targets: this.title,
      alpha: 1,
      y: height / 2 - 150,
      duration: 2000,
      ease: 'Power2'
    })

    // Choices Container
    const choiceStyle = {
      fontFamily: 'Outfit',
      fontSize: '20px',
      letterSpacing: 4,
      color: '#888888',
      padding: { x: 20, y: 10 }
    }

    const choice1 = this.add.text(width / 2 - 140, height / 2 + 80, '[ STAY ]', choiceStyle)
      .setOrigin(0.5).setScrollFactor(0).setInteractive().setAlpha(0)

    const choice2 = this.add.text(width / 2 + 140, height / 2 + 80, '[ LEAVE ]', choiceStyle)
      .setOrigin(0.5).setScrollFactor(0).setInteractive().setAlpha(0)

    this.tweens.add({
      targets: [choice1, choice2],
      alpha: 1,
      delay: 1500,
      duration: 1000
    })

    // Hover effects
    const setupChoice = (btn, text) => {
      btn.on('pointerover', () => {
        btn.setColor('#ffffff')
        btn.setScale(1.1)
        this.cameras.main.shake(100, 0.001)
      })
      btn.on('pointerout', () => {
        btn.setColor('#888888')
        btn.setScale(1)
      })
      btn.on('pointerdown', () => this.showEnding(text))
    }

    setupChoice(choice1, 'You chose to remain. A silent witness to a thousand years of shadows.')
    setupChoice(choice2, 'The wood splinters. The room dissolves. You are no longer just a chair.')
  }

  showEnding(text) {
    const { width, height } = this.cameras.main
    this.cameras.main.flash(1000, 255, 255, 255)

    const overlay = this.add.rectangle(0, 0, width, height, 0x000000)
      .setOrigin(0).setScrollFactor(0).setDepth(200).setAlpha(0)
    
    this.tweens.add({ targets: overlay, alpha: 1, duration: 2000 })

    const endText = this.add.text(width / 2, height / 2, text, {
      fontFamily: 'Outfit',
      fontSize: '24px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 400 },
      lineSpacing: 12
    }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setAlpha(0)

    const theEnd = this.add.text(width / 2, height - 100, 'T H E   E N D', {
      fontFamily: 'Outfit',
      fontSize: '18px',
      letterSpacing: 15,
      color: '#ff0000'
    }).setOrigin(0.5).setScrollFactor(0).setDepth(201).setAlpha(0)

    this.tweens.add({
      targets: [endText, theEnd],
      alpha: 1,
      delay: 2000,
      duration: 2000
    })
  }

  update() {}
}
