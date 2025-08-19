import React, { useMemo, useState } from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '@state'
import { API } from '@net/api'

type Option = { value: string; label: string }

export function CreateProjectModal({ onClose }: { onClose: ()=>void }){
  const content = useSelector((s: RootState)=>s.app.content)
  const [name, setName] = useState('New Project')
  const [type, setType] = useState('')
  const [subtype, setSubtype] = useState('')
  const [catSelections, setCatSelections] = useState<Record<string,string>>({})

  const typeOptions: Option[] = useMemo(()=> (content?.product_types || []).map((pt:any)=>({ value: pt.slug, label: pt.name || pt.slug })), [content])
  const selectedType = useMemo(()=> (content?.product_types || []).find((pt:any)=>pt.slug===type), [type, content])
  const subtypeOptions: Option[] = useMemo(()=> (selectedType?.subtypes || []).map((s:string)=>({ value: s, label: s })), [selectedType])

  const techOptionsByCategory = useMemo(()=>{
    const out: Record<string, Option[]> = {}
    const techs = content?.technologies || []
    const requiredTypes = new Set(selectedType?.required_types || [])
    const cats = selectedType?.required_categories || []
    const allowedCats = new Set((selectedType?.allowed_categories || []).filter(Boolean))
    const allowedTypes = new Set((selectedType?.allowed_types || []).filter(Boolean))
      console.log(allowedCats, allowedTypes)
    const selectedByOrder: string[] = []
    for (let i = 0; i < cats.length; i++) {
      const cat = cats[i]
      const selectedSoFar = new Set(selectedByOrder)
      const list = techs
        .filter((t:any) => t.category === cat)
        .filter((t:any) => {
          const types: string[] = Array.isArray(t.types) ? t.types : []
          const hasAllowed = (allowedCats.size > 0) || (allowedTypes.size > 0)
          const okRequired = requiredTypes.size > 0 ? types.some(tp => requiredTypes.has(tp)) : false
          const catAllowed = allowedCats.size > 0 && allowedCats.has(t.category)
          const typeAllowed = allowedTypes.size > 0 && types.some(tp => allowedTypes.has(tp))
          const okAllowed = hasAllowed ? (catAllowed || typeAllowed) : false

          if (requiredTypes.size > 0) {
            // Если не проходит required, проверяем allowed как фолбэк
            return okRequired || (hasAllowed && okAllowed)
          }
          // Если required_types нет — ориентируемся на allowed при его наличии, иначе пропускаем всё
          return hasAllowed ? okAllowed : true
        })
        .filter((t:any) => {
          const parents: string[] = t.parents || []
          if (!parents || parents.length === 0) return true
          return parents.every(p => selectedSoFar.has(p))
        })
        .map((t:any) => ({ value: t.slug, label: t.name || t.slug }))
        console.log(list)
      out[cat] = list
      const chosen = (catSelections as any)[cat]
      if (chosen) selectedByOrder.push(chosen)
    }
    return out
  }, [content, selectedType, catSelections])

  const onCreate = () => {
    const technologies = Object.values(catSelections).filter(Boolean)
    API.createProject(name, type, subtype, technologies as string[])
    onClose()
  }

  return (
    <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:420, background:'#161a22', color:'#e6edf3', border:'1px solid #30363d', borderRadius:8, padding:16 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
          <div style={{ fontWeight:600 }}>Create Project</div>
          <button onClick={onClose}>×</button>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          <label>
            <div>Name</div>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Project name" style={{ width:'100%' }} />
          </label>
          <label>
            <div>Type</div>
            <select value={type} onChange={e=>{ setType(e.target.value); setSubtype(''); setCatSelections({}) }} style={{ width:'100%' }}>
              <option value="">Select type...</option>
              {typeOptions.map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
          {subtypeOptions.length > 0 && (
            <label>
              <div>Subtype</div>
              <select value={subtype} onChange={e=>setSubtype(e.target.value)} style={{ width:'100%' }}>
                <option value="">Select subtype...</option>
                {subtypeOptions.map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          )}
          {selectedType && (selectedType.required_categories || []).map((cat:string) => (
            <label key={cat}>
              <div>{cat}</div>
              <select value={catSelections[cat] || ''} onChange={e=> setCatSelections(prev=> ({ ...prev, [cat]: e.target.value }))} style={{ width:'100%' }}>
                <option value="">Select technology...</option>
                {(techOptionsByCategory[cat] || []).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          ))}
          <div style={{ display:'flex', justifyContent:'flex-end', gap:8, marginTop:8 }}>
            <button onClick={onClose}>Cancel</button>
            <button onClick={onCreate} disabled={!name || !type}>Create</button>
          </div>
        </div>
      </div>
    </div>
  )
}


