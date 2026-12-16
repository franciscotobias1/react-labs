'use client'
import { Suspense } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Product } from '@/models/interfaces'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

const fetcher = (url: string) =>
  fetch(url).then(res => {
    if (!res.ok) {
      throw new Error('Erro ao obter produto')
    }
    return res.json()
  })

function ProdutoConteudo() {
  // B. Fetch de dados: o id vem do URL (pasta [id])
  const params = useParams<{ id: string }>()
  const { data, error, isLoading } = useSWR<Product>(
    `https://deisishop.pw.deisi.ulusofona.pt/products/${params.id}`,
    fetcher
  )

  if (error) return <p>Falha ao carregar o produto!</p>
  if (isLoading) return <p>A carregar...</p>
  if (!data) return <p>Produto inexistente</p>

  return (
    <>
      <Link href='/produtos' className='underline'>← Voltar</Link>
      <ProdutoDetalhe product={data} />
    </>
  )
}

// o Suspense é preciso porque esta app tem o cacheComponents ativo (next.config.ts)
export default function ProdutoPage() {
  return (
    <Suspense fallback={<p>A carregar...</p>}>
      <ProdutoConteudo />
    </Suspense>
  )
}
