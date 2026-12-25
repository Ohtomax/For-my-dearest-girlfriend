import { useEffect, useRef, useState } from 'react'

const tracks=import.meta.glob<string>('./recordings/*.{m4a,mp3}',{query:'?url',import:'default',eager:true})

type Track='01-welcome'|'02-kiss'|'03-puzzle'|'04-miss-me'|'05-goodnight'|'06-i-love-you'|'music'
function file(name:Track){
  return tracks['./recordings/'+name+'.m4a'] ?? tracks['./recordings/'+name+'.mp3']
}

export function Voice({name}:{name:Track}){
  const audio=useRef<HTMLAudioElement>(null)
  const [playing,set]=useState(false)
  const [failed,fail]=useState(false)
  const src=file(name)
  useEffect(()=>{
    const clip=audio.current
    return ()=>clip?.pause()
  },[src])
  if(!src)return null
  if(failed)return <p role="status">Audio unavailable. You can keep reading.</p>
  return <div className="voice">
    <audio ref={audio} preload="none" src={src} onPlay={()=>set(true)}
      onPause={()=>set(false)} onError={()=>fail(true)} />
    <button className="chip" onClick={()=>{
      const clip=audio.current!
      if(clip.paused)clip.play().catch(()=>fail(true))
      else clip.pause()
    }}>{playing?'Pause message':'Listen to Wesly'}</button>
  </div>
}
