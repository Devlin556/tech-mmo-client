import React from 'react'
import { useAppDispatch, useAppSelector } from '@ui/hooks'
import { API } from '@net/api'
import { setSelectedProject } from '@state'

export function TopControls({ onNew }: { onNew: () => void }){
  const dispatch = useAppDispatch()
  const selectedId = useAppSelector(s => s.app.selectedProjectId)
  const projects = useAppSelector(s => s.app.projects)

  const canAct = Boolean(selectedId && projects[selectedId])

  return (
    <div style={{ position:'absolute', top:16, left:16, display:'flex', gap:8 }}>
      <button onClick={()=> API.requestProjects()}>Refresh</button>
      <button onClick={()=> { if (canAct) API.pauseProject(selectedId!) }} disabled={!canAct}>Pause</button>
      <button onClick={()=> { if (canAct) API.resumeProject(selectedId!) }} disabled={!canAct}>Resume</button>
      <button onClick={()=> { if (canAct) API.nextStage(selectedId!) }} disabled={!canAct}>Next Stage</button>
      <button onClick={()=> onNew()}>New Project</button>
    </div>
  )
}


