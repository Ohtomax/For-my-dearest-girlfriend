import { hidingPlaces } from './Secrets'
import { SavedNotes } from './Jar'
import { gifts } from './Shop'
import { useRewards } from './Rewards'

const achievements=[
  ['gift','A kiss for Gre'],['puzzle','Better together'],['pairs','Memory keeper'],
  ['catch','Heart catcher'],['kisses','21 kisses'],['grown','Iris gardener'],
  ['bonus3','Extra puzzle'],['bonus4','Sixteen pieces'],['moon','Moonlight'],
  ['constellation','Stargazer'],['hold','Three-second hug'],['hug','Bear hug'],
  ['name','Seven taps'],['scratch','Under the tree'],['portrait','Hidden photo'],
]

export function Collection(){
  const {badges}=useRewards()
  const missing=hidingPlaces.filter((_,i)=>!badges.includes('heart'+(i+1)))
  const owned=gifts.filter((_,i)=>badges.includes('buy'+i))
  const earned=achievements.filter(([id])=>badges.includes(id))
  return <div className="album">
    <h2>Hidden hearts · {21-missing.length}/21</h2>
    <progress max="21" value={21-missing.length}/>
    <p>{missing.length?'Look for a tiny ♡ in '+missing[0]+'.':'You found them all, Babi!'}</p>
    <h2>Badges · {earned.length}/{achievements.length}</h2>
    <div>{achievements.map(([id,title])=><span key={id} className={badges.includes(id)?'earned':''}>{title}</span>)}</div>
    <p>Try the room title seven times, tap both bears, then hold one for three seconds or choose Extra long hug in Explore room.</p>
    <h2>Shop gifts · {owned.length}/{gifts.length}</h2>
    {owned.map(([title,message])=><details key={title}><summary>{title}</summary>{message}</details>)}
    <SavedNotes/>
  </div>
}
