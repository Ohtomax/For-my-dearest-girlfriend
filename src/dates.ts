export function checkDate(input: string, start: string, misses: number) {
  const [year, month, day] = input.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return 'invalid'
  if (input === start) return 'match'
  return misses >= 2 ? 'hint' : 'miss'
}

// Use local calendar fields on a UTC timeline so a daylight-saving change can't lose a day.
export function elapsed(start: string, now: Date) {
  const [year, month, day] = start.split('-').map(Number)
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  let months = (now.getFullYear() - year) * 12 + now.getMonth() - (month - 1)
  const anniversary = (offset: number) => {
    const last = new Date(Date.UTC(year, month + offset, 0)).getUTCDate()
    return Date.UTC(year, month - 1 + offset, Math.min(day, last))
  }
  if (today < anniversary(months)) months--
  if (months < 0) return [0,0,0,0,0,0]
  const days = (today - anniversary(months)) / 86400000
  return [Math.floor(months / 12), months % 12, days, now.getHours(), now.getMinutes(), now.getSeconds()]
}
