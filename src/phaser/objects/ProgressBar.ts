import Phaser from 'phaser'

export class ProgressBar extends Phaser.GameObjects.Container {
  private bg: Phaser.GameObjects.Rectangle
  private bar: Phaser.GameObjects.Rectangle
  private widthPx: number
  constructor(scene: Phaser.Scene, x: number, y: number, width: number, height: number){
    super(scene, x, y)
    this.widthPx = width
    this.bg = scene.add.rectangle(0, 0, width, height, 0x232734).setOrigin(0,0.5)
    this.bar = scene.add.rectangle(0, 0, 0, height, 0x2ecc71).setOrigin(0,0.5)
    this.add([this.bg, this.bar])
    scene.add.existing(this)
  }
  setPercent(pct: number){
    const clamped = Math.max(0, Math.min(100, pct))
    this.bar.width = this.widthPx * (clamped/100)
  }
}


