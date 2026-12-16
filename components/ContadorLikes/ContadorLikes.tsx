'use client'
import { useEffect, useState } from 'react'

interface ContadorLikesProps {
  title: string
}

export default function ContadorLikes({ title }: ContadorLikesProps) {
  const [likes, setLikes] = useState<number>(0)

  // lê os likes guardados, com uma chave por tecnologia
  useEffect(() => {
    const guardado = localStorage.getItem(`likes-${title}`)
    if (guardado) setLikes(parseInt(guardado))
  }, [title])

  function darLike() {
    const novo = likes + 1
    setLikes(novo)
    localStorage.setItem(`likes-${title}`, `${novo}`)
  }

  return (
    <button
      className='p-3 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'
      onClick={darLike}
    >
      👍 {likes}
    </button>
  )
}
