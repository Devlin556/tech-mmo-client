import { getContext, setPlayerId, setSkills, upsertProjects, patchProjectProgress, store, setContent } from '@state'
import { game } from '@proto/game'
import { mapPbSkills } from '@domain/types/player'
import { mapPbProjectSummaries } from '@domain/types/project'

class ApiClient {
  private ws: WebSocket | null = null
  private cleanup: (() => void) | null = null

  connect(url = `ws://${location.host}/ws`): Promise<void> {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return Promise.resolve()
    }
    if (this.cleanup) { try { this.cleanup() } catch {} this.cleanup = null }

    return new Promise((resolve) => {
      const ws = new WebSocket(url)
      ws.binaryType = 'arraybuffer'
      this.ws = ws
      ws.onopen = () => {
        const stored = (()=>{ try { return localStorage.getItem('player_id') || '' } catch { return '' } })()
        const pid = stored || getContext().playerId || ''
        const env = game.Envelope.create({ connect_request: game.ConnectRequest.create({ token: 'demo', player_id: pid }) })
        const bin = game.Envelope.encode(env).finish()
        ws.send(bin)
        // Optionally request content right after connect
        this.requestContent()
        resolve()
      }
      ws.onmessage = (ev) => this.handleMessage(ev)
      this.cleanup = () => { try { ws.close(1000, 'cleanup') } catch {} ; if (this.ws === ws) this.ws = null }
    })
  }

  disconnect(){ if (this.cleanup) this.cleanup() }

  private handleMessage(ev: MessageEvent){
    const buf = new Uint8Array(ev.data as ArrayBuffer)
    const env = game.Envelope.decode(buf)
    switch (true) {
      case !!env.server_snapshot: {
          console.log(env.server_snapshot)
        if (env.server_snapshot?.player) {
          const pid = env.server_snapshot.player.id || ''
          store.dispatch(setPlayerId(pid))
          try { if (pid) localStorage.setItem('player_id', pid) } catch {}
          if (env.server_snapshot.player.skills) store.dispatch(setSkills(mapPbSkills(env.server_snapshot.player.skills as any)))
        }
        if (env.server_snapshot.projects) store.dispatch(upsertProjects(mapPbProjectSummaries(env.server_snapshot.projects as any)))
        break
      }
      case !!env.projects_list: {
        store.dispatch(upsertProjects(mapPbProjectSummaries(env.projects_list?.items as any)))
        break
      }
      case !!env.content: {
        const c = env.content
        const content = c ? {
          product_types: (c.product_types || []).map(pt => ({
            slug: pt.slug || '',
            name: pt.name || '',
            subtypes: pt.subtypes || [],
            required_categories: pt.required_categories || [],
            required_types: pt.required_types || [],
            allowed_categories: (pt as any).allowed_categories || [],
            allowed_types: (pt as any).allowed_types || [],
          })),
          technologies: (c.technologies || []).map(t => ({
            slug: t.slug || '',
            name: t.name || '',
            category: t.category || '',
            types: (Array.isArray((t as any).types) ? (t as any).types : ((t as any).type ? [ (t as any).type ] : [])).filter(Boolean),
            parents: t.parent || [],
          })),
          perks: c.perks || [],
          features: c.features || [],
        } : undefined
        store.dispatch(setContent(content))
        break
      }
      case !!env.progress_update: {
        if (env.progress_update?.project_id) {
          store.dispatch(patchProjectProgress({ id: env.progress_update.project_id, percent: env.progress_update.progress_percent ?? 0 }))
        }
        break
      }
      default:
        break
    }
  }

  private sendEnvelope(env: game.IEnvelope){
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return
    const bin = game.Envelope.encode(game.Envelope.create(env)).finish()
    this.ws.send(bin)
  }

  startProject(name: string, technologies: string[]){
    this.sendEnvelope({ start_product: game.StartProduct.create({ name, technologies }) })
  }
  pauseProject(id: string){ this.sendEnvelope({ pause_project: game.ProjectRef.create({ id }) }) }
  resumeProject(id: string){ this.sendEnvelope({ resume_project: game.ProjectRef.create({ id }) }) }
  nextStage(id: string){ this.sendEnvelope({ progress_update: game.ProgressUpdate.create({ name: 'next_stage', project_id: id }) }) }
  requestProjects(){ this.sendEnvelope({ list_projects: game.ListProjects.create({}) }) }
  requestContent(){ this.sendEnvelope({ content_request: game.ContentRequest.create({}) }) }

  createProject(name: string, type: string, subtype: string, technologies: string[]){
    this.sendEnvelope({ create_project: game.CreateProject.create({ name, type, subtype, technologies }) })
  }
}

export const API = new ApiClient()


