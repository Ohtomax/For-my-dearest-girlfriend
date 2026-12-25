import { useRewards } from './Rewards'

export const hidingPlaces = [
  'Room','Room','Room','My mood','Night sky','Arcade','Goodnight','Shop','Explore',
  'Diary','Diary','Diary','Diary','Diary','Diary',
  'Gift','Puzzle','Gallery','Irises','Letter','Finale',
]

export function Secret({number}:{number:number}){
  const {badges,earn}=useRewards()
  const id='heart'+number
  if(badges.includes(id))return null
  return <button className={'secret h'+number} aria-label={'Find heart '+number}
    onClick={()=>earn(id)}>♡</button>
}

export function RoomSecret({panel}:{panel:string}){
  const index=hidingPlaces.indexOf(panel)
  return index>=3 && index<9?<Secret number={index+1}/>:null
}
