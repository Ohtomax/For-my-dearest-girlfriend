import { useEffect, useRef, useState } from 'react'

// A pause during buffering rejects play() even when the recording is valid.
function play(clip:HTMLAudioElement,onFailure:()=>void){
  clip.play().catch((error:unknown)=>{
    if(error instanceof DOMException && error.name==='AbortError')return
    onFailure()
  })
}

const tracks=import.meta.glob<string>('./recordings/{01-welcome,02-kiss,03-puzzle,04-miss-me,05-goodnight,06-i-love-you,music}.{m4a,mp3}',{query:'?url',import:'default',eager:true})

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
      if(clip.paused)play(clip,()=>fail(true))
      else clip.pause()
    }}>{playing?'Pause message':'Listen to Wesly'}</button>
  </div>
}

// A user gesture starts each track. Returning from a message never forces playback.
export function useSound(){
  const music=file('music')
  const [taps,switchTaps]=useState(false)
  const sound=useRef<AudioContext|null>(null)
  const track=useRef<HTMLAudioElement|null>(null)
  const [playing,set]=useState(false)
  const [failed,fail]=useState(false)
  useEffect(()=>{
    const player=track.current
    function stop(){
      if(document.hidden)document.querySelectorAll('audio').forEach(clip=>clip.pause())
    }
    function solo(event:Event){
      document.querySelectorAll('audio').forEach(clip=>{if(clip!==event.target)clip.pause()})
    }
    document.addEventListener('play',solo,true)
    document.addEventListener('visibilitychange',stop)
    return ()=>{
      player?.pause()
      void sound.current?.close()
      document.removeEventListener('play',solo,true)
      document.removeEventListener('visibilitychange',stop)
    }
  },[])
  useEffect(()=>{
    if(!taps)return
    function click(event:MouseEvent){
      if(!(event.target instanceof Element) || !event.target.closest('button'))return
      const ctx=sound.current
      if(!ctx || ctx.state!=='running')return
      const pop=ctx.createOscillator()
      const gain=ctx.createGain()
      pop.frequency.setValueAtTime(640,ctx.currentTime)
      pop.frequency.exponentialRampToValueAtTime(140,ctx.currentTime+.045)
      gain.gain.setValueAtTime(.035,ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.05)
      pop.connect(gain).connect(ctx.destination)
      pop.start()
      pop.stop(ctx.currentTime+.055)
    }
    document.addEventListener('click',click)
    return ()=>document.removeEventListener('click',click)
  },[taps])
  const player=music?<audio loop src={music} ref={track} preload="none" onError={()=>fail(true)}
    onPlay={()=>set(true)} onPause={()=>set(false)}/>:null
  const controls=<div className="room-links">
    {window.AudioContext && <button aria-pressed={taps} onClick={()=>{
      if(!taps){
        sound.current??=new AudioContext()
        void sound.current.resume().catch(()=>switchTaps(false))
      }
      switchTaps(!taps)
    }}>{taps?'Sounds on':'Sounds off'}</button>}
    {music && !failed && <button onClick={()=>{
      if(playing)track.current?.pause()
      else if(track.current)play(track.current,()=>fail(true))
    }}>{playing?'Pause music':'Play music'}</button>}
    {failed && <p>Music unavailable.</p>}
  </div>
  return {player,controls}
}
