import tecnologias from '@/app/data/tecnologias.json'

export default function TecnologiasPage() {
  return (
    <>
      <h2>Tecnologias Exploradas</h2>
      <ul className='flex flex-col gap-4'>
        {tecnologias.map((tecnologia, i) => (
          <li key={i} className='flex items-center gap-4'>
            <img
              src={`/tecnologias/${tecnologia.image}`}
              alt={tecnologia.title}
              className='w-12 h-12'
            />
            <div>
              <h3>{tecnologia.title}</h3>
              <p>{tecnologia.description}</p>
              <p>{'★'.repeat(tecnologia.rating)}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
