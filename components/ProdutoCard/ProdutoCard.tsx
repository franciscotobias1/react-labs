import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/models/interfaces'

interface ProdutoCardProps {
  product: Product
  onAdd?: () => void // opcional: só aparece o botão se for passada
  onRemove?: () => void
}

export default function ProdutoCard({ product, onAdd, onRemove }: ProdutoCardProps) {
  return (
    <article className='border p-4 rounded-2xl text-center'>
      <Image
        src={`https://deisishop.pw.deisi.ulusofona.pt${product.image}`}
        alt={product.title}
        width={150}
        height={150}
        style={{ height: 'auto' }}
      />
      <h2>{product.title}</h2>
      <p>{product.price} €</p>
      <Link href={`/produtos/${product.id}`} className='underline mr-2'>+info</Link>
      {onAdd && <button onClick={onAdd} className='border rounded px-2'>Adicionar</button>}
      {onRemove && <button onClick={onRemove} className='border rounded px-2'>Remover</button>}
    </article>
  )
}
