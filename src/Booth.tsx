import { useEffect, useRef, useState } from 'react'
import { memories, photos } from './content'
import { Photo, photoUrl } from './Photo'

const pictures=[photos.kiss,photos.puzzle,...memories.map(m=>m.photo),photos.finale]
function readPhoto(file:string){
  return new Promise<HTMLImageElement|null>(resolve=>{
    const image=new Image()
    image.onload=()=>resolve(image)
    image.onerror=()=>resolve(null)
    image.src=photoUrl(file)
  })
}

function crop(ctx:CanvasRenderingContext2D,image:HTMLImageElement|null,x:number,y:number,w:number,h:number){
  if(!image){
    ctx.fillStyle='#ffc2cd'
    ctx.fillRect(x,y,w,h)
    ctx.fillStyle='#983455'
    ctx.font='72px serif'
    ctx.fillText('♡',x+w/2,y+h/2)
    return
  }
  const scale=Math.max(w/image.naturalWidth,h/image.naturalHeight)
  ctx.drawImage(image,(image.naturalWidth-w/scale)/2,(image.naturalHeight-h/scale)/2,w/scale,h/scale,x,y,w,h)
}

export function Booth(){
  const canvas=useRef<HTMLCanvasElement>(null)
  const [files,setFiles]=useState([0,2,8])
  const [caption,write]=useState('Wesly & Gre ♡')
  const [wide,layout]=useState(false)
  const [images,setImages]=useState<(HTMLImageElement|null)[]>([])
  const [ready,setReady]=useState(false)
  useEffect(()=>{
    let active=true
    setReady(false)
    Promise.all(files.map(i=>readPhoto(pictures[i]))).then(result=>{
      if(active){setImages(result);setReady(true)}
    })
    return ()=>{active=false}
  },[files])
  useEffect(()=>{
    const page=canvas.current!
    const ctx=page.getContext('2d')!
    const w=page.width,h=page.height
    ctx.fillStyle='#fff4e4'
    ctx.fillRect(0,0,w,h)
    ctx.textAlign='center'
    images.forEach((image,i)=>{
      if(wide)crop(ctx,image,30+i*330,30,310,415)
      else crop(ctx,image,30,30+i*405,540,385)
    })
    ctx.fillStyle='#9c3455'
    ctx.font='italic 48px Georgia, serif'
    ctx.fillText(caption,w/2,h-78,w-55)
    ctx.font='25px Georgia, serif'
    ctx.fillText('21  •  10  •  2026',w/2,h-29)
  },[images,caption,wide])
  return <div className="booth">
    <p>Pick three photos in order. Each tap replaces the oldest.</p>
    <div className="thumbnails">{pictures.map((file,i)=><button key={file} aria-label={'Pick photo '+(i+1)}
      onClick={()=>setFiles(prev=>[prev[1],prev[2],i])}><Photo file={file} alt=""/></button>)}</div>
    <div className="room-links">
      <button aria-pressed={!wide} onClick={()=>layout(false)}>Strip</button>
      <button aria-pressed={wide} onClick={()=>layout(true)}>Postcard</button>
    </div>
    <input aria-label="Caption" maxLength={40} value={caption} onChange={e=>write(e.target.value)}/>
    <canvas ref={canvas} aria-label="Photo preview" width={wide?1030:600} height={wide?595:1350}/>
    {!ready && <p role="status">Preparing your pictures…</p>}
  </div>
}
