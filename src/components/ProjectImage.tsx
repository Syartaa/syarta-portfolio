import { useState } from 'react'

type ProjectImageProps = {
  src: string
  name: string
}

export function ProjectImage({ src, name }: ProjectImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="image-placeholder" role="img" aria-label={`${name} screenshot`}>
        <span>{name}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={`${name} screenshot`}
      onError={() => setFailed(true)}
    />
  )
}
