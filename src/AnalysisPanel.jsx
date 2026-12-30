'use client'
import { useEffect, useRef } from 'react'

export default function AnalysisPanel() {
  const dialog = useRef(null)
  const frame = useRef(null)
  useEffect(() => {
    let file = null
    const send = () => frame.current?.contentWindow?.postMessage({ type: 'input', file }, location.origin)
    const open = (event) => {
      file = (event).detail
      dialog.current?.showModal()
      if (frame.current?.getAttribute('src')) send()
      else frame.current?.setAttribute('src', '/analysis/index.html')
    }
    const ready = (event) => {
      if (event.origin === location.origin && event.source === frame.current?.contentWindow && event.data?.type === 'ready') send()
    }
    window.addEventListener('measure-input', open)
    window.addEventListener('message', ready)
    return () => {
      window.removeEventListener('measure-input', open)
      window.removeEventListener('message', ready)
    }
  }, [])
  return <>
    <button id="workbench-trigger" type="button" onClick={() => window.dispatchEvent(new CustomEvent('measure-input'))}
      style={{ position: 'fixed', right: 18, bottom: 78, zIndex: 70, cursor: 'pointer', background: '#101724', boxShadow: '0 4px 20px #0003', color: '#a1f2c1', padding: '11px 16px', border: '1px solid #a1f2c1', font: 'bold 13px system-ui', borderRadius: 28 }}>
      ↗ Price a batch
    </button>
    <dialog ref={dialog} aria-label="Collection ledger" style={{ width:'min(940px,96vw)', height:'min(850px,94dvh)', padding:0, margin:'auto', borderRadius:20, background:'#101724', border:'1px solid #526078', boxShadow:'0 0 0 100vmax #010714bd' }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close analysis" style={{position:'absolute',top:8,right:12,background:'#26364d',color:'white',padding:'5px 11px',borderRadius:14,cursor:'pointer'}}>×</button>
      <iframe title="Collection ledger" ref={frame} style={{display:'block',width:'100%',height:'100%',border:0}} />
    </dialog>
  </>
}
