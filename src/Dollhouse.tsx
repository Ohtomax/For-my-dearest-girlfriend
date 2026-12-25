import { Canvas, useThree } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { OrthographicCamera } from 'three'

function View({ reset, fail }: {reset:number; fail:()=>void}) {
  const {camera,gl,size,invalidate}=useThree()
  useEffect(()=>{
    if(!(camera instanceof OrthographicCamera))return
    const controls=new OrbitControls(camera,gl.domElement)
    const zoom=Math.min(size.width/9.2,size.height/8.2)
    camera.position.set(6,7.5,8)
    camera.zoom=zoom
    camera.updateProjectionMatrix()
    controls.target.set(0,1.25,0)
    controls.enablePan=false
    controls.minAzimuthAngle=.08
    controls.maxAzimuthAngle=1.49
    controls.minPolarAngle=.55
    controls.maxPolarAngle=1.3
    controls.minZoom=zoom*.9
    controls.maxZoom=zoom*2.2
    controls.addEventListener('change',()=>invalidate())
    controls.update()
    gl.domElement.addEventListener('webglcontextlost',fail)
    return ()=>{
      controls.dispose()
      gl.domElement.removeEventListener('webglcontextlost',fail)
    }
  },[camera,gl,size,reset,fail,invalidate])
  return null
}

export type Point=[number,number,number]
export function Box({at,size,color}:{at:Point;size:Point;color:string}){
  return <mesh position={at}><boxGeometry args={size}/><meshStandardMaterial color={color}/></mesh>
}

export default function Dollhouse({fail}:{fail:()=>void}){
  const [reset,set]=useState(0)
  return <div className="dollhouse">
    <Canvas orthographic dpr={[1,1.5]} frameloop="demand" camera={{position:[6,7.5,8]}} fallback={<button onClick={fail}>Use illustrated room</button>}>
      <View reset={reset} fail={fail}/>
      <ambientLight intensity={1.7}/>
      <directionalLight position={[3,7,4]} intensity={2}/>
      <Box at={[0,-.2,0]} size={[6.2,.4,6.2]} color="#bf7378"/>
      <Box at={[0,1.8,-3]} size={[6.2,3.6,.16]} color="#ffc2cc"/>
      <Box at={[-3,1.8,0]} size={[.16,3.6,6.2]} color="#ffe5d9"/>
    </Canvas>
    <button className="chip reset-view" onClick={()=>set(reset+1)}>Reset view</button>
  </div>
}
