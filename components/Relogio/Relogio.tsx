'use client'
import { useEffect, useState } from 'react'

export default function Relogio() {
  const [hora, setHora] = useState<string>('')

  useEffect(() => {
    setHora(new Date().toLocaleTimeString())

    const id = setInterval(() => {
      setHora(new Date().toLocaleTimeString())
    }, 1000)

    // cleanup: pára o temporizador quando o componente desaparece
    return () => clearInterval(id)
  }, [])

  return <p>{hora}</p>
}
