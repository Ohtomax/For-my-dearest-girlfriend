import { createContext, useContext, useEffect } from 'react'
import { balance } from './wallet'

export const Rewards = createContext<{badges:string[]; earn:(id:string)=>void}>({badges:[],earn:()=>{}})
export function useRewards(){
  return useContext(Rewards)
}
export function useBadge(id:string, done:boolean){
  const {earn}=useRewards()
  useEffect(()=>{if(done)earn(id)},[id,done,earn])
}
export function Balance(){
  const {badges}=useRewards()
  return <strong className="balance" aria-live="polite">{balance(badges)} ♥</strong>
}
