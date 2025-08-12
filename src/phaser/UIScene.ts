import Phaser from 'phaser'
import { subscribeContext, getContext, setSelectedProject, store } from '../state'
import { API } from '../net/api'
import { ProgressBar } from './objects/ProgressBar'
import { Project } from '../domain/types/project';

export class UIScene extends Phaser.Scene {
  title!: Phaser.GameObjects.Text
  bar!: ProgressBar
  projectsList!: Phaser.GameObjects.Container
  createButton!: Phaser.GameObjects.Text
  skillsList!: Phaser.GameObjects.Container
  private unsubscribeState?: () => void

  constructor(){ super('ui') }

  create(){
    const w = this.game.scale.width
    // Header
    this.title = this.add.text(16, 18, '-', { color:'#eaeaea', fontSize:'18px' })
    this.bar = new ProgressBar(this, 16, 44, w-32, 12)

    const pause = this.add.text(w-220, 12, '[ Pause ]', { color:'#eaeaea'}).setInteractive({ useHandCursor:true })
    const resume = this.add.text(w-140, 12, '[ Resume ]', { color:'#eaeaea'}).setInteractive({ useHandCursor:true })
    this.createButton = this.add.text(w-60, 12, '[ + ]', { color:'#2ecc71'}).setInteractive({ useHandCursor:true })
    pause.on('pointerup', () => { const id = getContext().selectedProjectId; if (id) API.pauseProject(id) })
    resume.on('pointerup', () => { const id = getContext().selectedProjectId; if (id) API.resumeProject(id) })
    this.createButton.on('pointerup', () => this.openCreateModal())

    // Projects list (left panel)
    this.projectsList = this.add.container(16, 100)
    const refresh = this.add.text(16, 78, '[ Refresh ]', { color:'#eaeaea'}).setInteractive({ useHandCursor:true })
    refresh.on('pointerup', () => API.requestProjects())

    // Skills panel (right)
    this.skillsList = this.add.container(this.game.scale.width - 240, 80)
    this.add.text(this.game.scale.width - 240, 60, 'Skills', { color:'#eaeaea'})

    // Subscribe to global state updates via Redux store
    this.unsubscribeState = subscribeContext(() => this.render())

    // Initial fetch
    API.requestProjects()

    // Cleanup on scene shutdown/destroy
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.unsubscribeState?.())
    this.events.once(Phaser.Scenes.Events.DESTROY, () => this.unsubscribeState?.())
  }

  render(){
    const w = this.game.scale.width
    const ctx = getContext()
    // Ensure a selected project if any exists
    const keys = Object.keys(ctx.projects)
    if (!ctx.selectedProjectId && keys.length > 0){
      store.dispatch(setSelectedProject(keys[0]))
    }

    const it = ctx.projects[ctx.selectedProjectId] as Project | undefined
    if (it){
      this.title.setText(`${it.name} — ${it.status}`)
      this.bar.setPercent(it.progress_percent || 0)
    }
    // render projects list
    this.projectsList.removeAll(true)
    const items: Project[] = Object.values(ctx.projects) as Project[]
    items.sort((a, b) => (a.name||'').localeCompare(b.name||''))
    let y = 0
    for (const p of items){
      const row = this.add.text(0, y, `${p.name}  ${p.progress_percent}%`, { color:'#aab' }).setInteractive({ useHandCursor:true })
      row.on('pointerup', ()=> store.dispatch(setSelectedProject(p.id)))
      this.projectsList.add(row)
      y += 18
    }

    // render skills
    this.skillsList.removeAll(true)
    const skillEntries = Object.entries(ctx.skills as Record<string,{level:number; xp:number}>)
    let sy = 0
    for (const [name, st] of skillEntries){
      const row = this.add.text(0, sy, `${name}: Lv ${st.level} (${Math.round(st.xp)} xp)`, { color:'#aab' })
      this.skillsList.add(row)
      sy += 18
    }
  }

  openCreateModal(){
    const name = prompt('Project name', 'New App') || ''
    const techs = prompt('Technologies (comma-separated)', 'Go,PostgreSQL,React') || ''
    const arr = techs.split(',').map(s=>s.trim()).filter(Boolean)
    if (name && arr.length) API.startProject(name, arr)
  }
}


