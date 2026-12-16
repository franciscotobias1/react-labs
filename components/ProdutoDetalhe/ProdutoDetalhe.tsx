import Image from 'next/image'
import { Product } from '@/models/interfaces'

interface ProdutoDetalheProps {
  product: Product
}

export default function ProdutoDetalhe({ product }: ProdutoDetalheProps) {
  return (
    <article className='bg-white m-4 p-6 rounded-2xl'>
      <Image
        src={`https://deisishop.pw.deisi.ulusofona.pt${product.image}`}
        alt={product.title}
        width={200}
        height={200}
        style={{ height: 'auto' }}
      />
      <h2 className='font-bold text-xl'>{product.title}</h2>
      <p>{product.price} €</p>
      <p>Categoria: {product.category}</p>
      <p>{product.description}</p>
      <p>Rating: {product.rating.rate} ({product.rating.count} avaliações)</p>
    </article>
  )
}
