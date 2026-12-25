const rewards: [RegExp,number][] = [
  [/^gift$/,5], [/^puzzle$/,15], [/^memory[0-5]$/,5], [/^iris[0-4]$/,5],
  [/^(catch|kisses|pairs|grown|bonus[34]|constellation|scratch|hug|name|moon|portrait|hold)$/,10],
  [/^heart([1-9]|1[0-9]|2[01])$/,10], [/^star[0-7]$/,0], [/^card[12]$/,0], [/^note(?:0|[1-9][0-9]?)$/,0],
]
export const prices=[1,5,5,10,15,20,21]
function points(id:string){
  if(/^buy[0-6]$/.test(id))return -prices[Number(id[3])]
  return rewards.find(([pattern])=>pattern.test(id))?.[1]
}
export function balance(items:string[]){
  return [...new Set(items)].reduce((amount,id)=>amount+(points(id)??0),0)
}
export function claim(items:string[],id:string){
  const value=points(id)
  if(value===undefined || items.includes(id) || (value<0 && balance(items)+value<0))return items
  return [...items,id]
}
export function restore(data:unknown):string[]|undefined{
  if (!Array.isArray(data) || data.length>256) return
  return data.reduce<string[]>((saved,id)=>typeof id==='string'?claim(saved,id):saved,[])
}
