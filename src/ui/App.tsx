import React, { useEffect, useRef, useState } from 'react'
import Phaser from 'phaser'
import { API } from '../net/api'
import { UIScene } from '../phaser/UIScene'
import { useSelector } from 'react-redux'
import type { RootState } from '../state'
import { CreateProjectModal } from './CreateProjectModal'

function usePhaser() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: ref.current,
      backgroundColor: '#0f1115',
      scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH, width: 800, height: 600 },
      scene: { create(){ this.scene.add('ui', UIScene, true) } }
    }
    const game = new Phaser.Game(config)
    return () => game.destroy(true)
  }, [])
  return ref
}

export function App(){
  useEffect(() => {
    let mounted = true
    API.connect().then(()=>{
      if (!mounted) API.disconnect()
    })
    return () => { mounted = false; API.disconnect() }
  }, [])
  
  const containerRef = usePhaser()
  const [showCreate, setShowCreate] = useState(false)
  return (
    <div style={{ display:'flex', height:'100vh' }}>
      <div ref={containerRef} style={{ flex:1 }} />
      <div style={{ position:'absolute', top: 16, left: 16, display:'flex', gap:8 }}>
        <button onClick={()=>setShowCreate(true)}>New Project</button>
      </div>
      {showCreate && <CreateProjectModal onClose={()=>setShowCreate(false)} />}
    </div>
  )
}

