import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Project } from '@domain/types/project'
import type { Skills } from '@domain/types/player'
import { mapPbProjectSummaries } from '@domain/types/project'
import type { ContentView } from '@domain/types/content'

// ContentView types moved to @domain/types/content

export type AppState = {
  playerId: string
  projects: Record<string, Project>
  selectedProjectId: string
  skills: Skills
  content?: ContentView
}

const initialState: AppState = {
  playerId: (typeof localStorage !== 'undefined' && localStorage.getItem('player_id')) || '',
  projects: {},
  selectedProjectId: '',
  skills: {},
  content: undefined,
}

const slice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setPlayerId(state, action: PayloadAction<string>) {
      state.playerId = action.payload || ''
      try { localStorage.setItem('player_id', state.playerId) } catch {}
    },
    upsertProjects(state, action: PayloadAction<Project[]>) {
      for (const p of action.payload) {
        const prev = state.projects[p.id]
        if (!prev || prev.name !== p.name || prev.status !== p.status || prev.progress_percent !== p.progress_percent) {
          state.projects[p.id] = p
        }
      }
    },
    patchProjectProgress(state, action: PayloadAction<{ id: string; percent: number }>) {
      const p = state.projects[action.payload.id]
      if (p) p.progress_percent = action.payload.percent
    },
    setSelectedProject(state, action: PayloadAction<string>) { state.selectedProjectId = action.payload || '' },
    setSkills(state, action: PayloadAction<Skills>) { state.skills = action.payload || {} },
    setContent(state, action: PayloadAction<ContentView | undefined>){
        console.log('Set content'); state.content = action.payload },
  }
})

export const { setPlayerId, upsertProjects, patchProjectProgress, setSelectedProject, setSkills, setContent } = slice.actions

export const store = configureStore({ reducer: { app: slice.reducer } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export function getContext(){ return store.getState().app }
export function subscribeContext(cb: (ctx: AppState)=>void){ return store.subscribe(() => cb(store.getState().app)) }


