'use client'
import { useEffect, useState } from 'react'

const botao = 'p-4 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'

export default function Contador() {
  // A. Estados
  const [contar, setContar] = useState<number>(0)
  const [historico, setHistorico] = useState<number[]>([])

  // F. Efeitos
  // o localStorage só existe no browser, por isso é lido dentro do useEffect
  useEffect(() => {
    const guardado = localStorage.getItem('Contar')
    if (guardado) setContar(parseInt(guardado))
  }, [])

  // E. Handlers
  function atualizar(novoValor: number) {
    if (novoValor < 0 || novoValor > 10) return
    setContar(novoValor)
    setHistorico([...historico, novoValor])
    localStorage.setItem('Contar', `${novoValor}`)
  }

  // C. Cor calculada a partir do estado (não precisa de useState)
  let cor = 'text-red-700'
  if (contar >= 8) cor = 'text-green-700'
  else if (contar >= 4) cor = 'text-yellow-300'

  // G. Renderização
  return (
    <>
      <h2 className={`text-center text-7xl mb-7 ${cor}`}>{contar}</h2>

      <div className='flex gap-5'>
        <button className={botao} onClick={() => atualizar(contar + 1)}>Incrementar</button>
        <button className={botao} onClick={() => atualizar(contar - 1)}>Decrementar</button>
        <button className={botao} onClick={() => atualizar(0)}>Reset</button>
      </div>

      <ul className='list-disc ml-8 mt-8'>
        {historico.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>

      <button className={botao} onClick={() => setHistorico([])}>Limpar lista</button>
    </>
  )
}
