export default function MagiaDoJSX() {
  // JSX guardado numa variável
  const magia = <strong>HTML dentro de JavaScript</strong>
  const tecnologias = 'React e Next.js'

  return (
    <div className='bg-red-900 p-3 m-3 rounded-3xl'>
      <p>Este é o meu componente MagiaDoJSX.</p>
      <p>Um componente é uma função que retorna JSX - {magia}.</p>
      <p>Os componentes são usados em {tecnologias}</p>
    </div>
  )
}
