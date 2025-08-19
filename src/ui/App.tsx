import React, { useEffect, useRef, useState } from 'react'
import { API } from '@net/api'
import { TopControls } from '@ui/components/TopControls'
import { CreateProjectModal } from '@ui/components/CreateProjectModal'

function usePhaser() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    let destroyed = false
    let game: any
    ;(async () => {
      const [{ default: Phaser }, { UIScene }] = await Promise.all([
        import('phaser'),
        import('@phaser/scenes/UIScene'),
      ])
      if (destroyed) return
      const config: any = {
        type: Phaser.AUTO,
        parent: ref.current,
        backgroundColor: '#0f1115',
        scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH, width: 800, height: 600 },
        scene: { create(){ (this as any).scene.add('ui', UIScene, true) } }
      }
      game = new Phaser.Game(config)
    })()
    return () => { destroyed = true; if (game) game.destroy(true) }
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
      <TopControls onNew={()=> setShowCreate(true)} />
      {showCreate && <CreateProjectModal onClose={()=>setShowCreate(false)} />}
    </div>
  )
}

