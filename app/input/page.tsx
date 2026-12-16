'use client'
import { useState } from 'react'

const tecnologias = ['React', 'JavaScript', 'HTML', 'CSS']
const campo = 'p-3 w-full bg-white text-amber-950 rounded-2xl'
const botao = 'p-3 bg-white text-amber-950 rounded-2xl hover:bg-yellow-200'

export default function InputPage() {
  // A. Estados
  const [texto, setTexto] = useState<string>('')
  const [tecnologia, setTecnologia] = useState<string>(tecnologias[0])
  const [tarefa, setTarefa] = useState<string>('')
  const [tarefas, setTarefas] = useState<string[]>([])
  const [editando, setEditando] = useState<number | null>(null) // índice da tarefa a editar

  // E. Handlers
  function adicionar() {
    if (tarefa.trim() === '') return

    if (editando !== null) {
      // substitui só a tarefa que está a ser editada
      setTarefas(tarefas.map((t, i) => (i === editando ? tarefa : t)))
      setEditando(null)
    } else {
      setTarefas([...tarefas, tarefa])
    }
    setTarefa('')
  }

  function editar(index: number) {
    setTarefa(tarefas[index])
    setEditando(index)
  }

  function apagar(index: number) {
    setTarefas(tarefas.filter((_, i) => i !== index))
    if (editando === index) {
      setEditando(null)
      setTarefa('')
    }
  }

  // G. Renderização
  return (
    <div className='min-w-md'>
      <input
        type='text'
        className={campo}
        placeholder='Escreve alguma coisa'
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />
      <p className='mt-5 text-xl break-words'>{texto}</p>

      <p className='mt-10 text-xl'>Seleciona uma tecnologia!</p>
      <select
        className={campo}
        value={tecnologia}
        onChange={(e) => setTecnologia(e.target.value)}
      >
        {tecnologias.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <p className='mt-5 text-xl'>Escolheste: {tecnologia}</p>

      <div className='flex gap-3 mt-10'>
        <input
          type='text'
          className={campo}
          placeholder='Nova tarefa'
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
        />
        <button className={botao} onClick={adicionar}>
          {editando !== null ? 'Guardar' : 'Inserir'}
        </button>
      </div>

      <ul className='list-disc ml-6 mt-5'>
        {tarefas.map((t, index) => (
          <li key={index} className='break-words'>
            {t}
            <button className={`ml-3 px-2 ${botao}`} onClick={() => editar(index)}>Editar</button>
            <button className={`ml-2 px-2 ${botao}`} onClick={() => apagar(index)}>Apagar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
