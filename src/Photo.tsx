import { useState } from 'react'

export function photoUrl(file: string) {
  return import.meta.env.BASE_URL + 'photos/' + file
}

export function Photo({ file, alt }: { file: string; alt: string }) {
  const [failed, setFailed] = useState('')
  if (failed === file) return <span role="img" aria-label={alt} className="missing">♡</span>
  return <img src={photoUrl(file)} alt={alt} onError={() => setFailed(file)} />
}
