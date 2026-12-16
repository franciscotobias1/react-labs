'use client'
import { useEffect, useState } from 'react'
import useSWR from 'swr'
import { Product, RespostaCompra } from '@/models/interfaces'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'

const fetcher = (url: string) =>
  fetch(url).then(res => {
    if (!res.ok) {
      throw new Error('Erro ao obter dados')
    }
    return res.json()
  })

export default function ProdutosPage() {
  // A. Estados
  const [search, setSearch] = useState<string>('')
  const [ordenacao, setOrdenacao] = useState<string>('nome-asc')
  const [filteredData, setFilteredData] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])
  const [name, setName] = useState<string>('')
  const [student, setStudent] = useState<boolean>(false)
  const [coupon, setCoupon] = useState<string>('')
  const [resposta, setResposta] = useState<RespostaCompra | null>(null)

  // B. Fetch de dados
  const { data, error, isLoading } = useSWR<Product[]>(
    'https://deisishop.pw.deisi.ulusofona.pt/products',
    fetcher
  )

  // C. Dados calculados
  const total = cart.reduce((soma, p) => soma + Number(p.price), 0)

  // E. Handlers
  // atualiza o estado e guarda o carrinho no localStorage
  function atualizarCart(novoCart: Product[]) {
    setCart(novoCart)
    localStorage.setItem('cart', JSON.stringify(novoCart))
  }

  function adicionar(product: Product) {
    atualizarCart([...cart, product])
  }

  function remover(index: number) {
    atualizarCart(cart.filter((_, i) => i !== index))
  }

  function comprar() {
    fetch('https://deisishop.pw.deisi.ulusofona.pt/buy', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        products: cart.map(product => product.id),
        name: name,
        student: student,
        coupon: coupon,
      }),
    })
      .then(res => {
        if (!res.ok) {
          throw new Error(res.statusText)
        }
        return res.json()
      })
      .then(result => {
        setResposta(result)
        if (!result.error) atualizarCart([])
      })
      .catch(() => {
        setResposta({ error: 'Erro ao comprar' })
      })
  }

  // F. Efeitos
  // lê o carrinho guardado (só no browser, por isso dentro do useEffect)
  useEffect(() => {
    const guardado = localStorage.getItem('cart')
    if (guardado) setCart(JSON.parse(guardado))
  }, [])

  // filtra e ordena sempre que a pesquisa, a ordenação ou os dados mudam
  useEffect(() => {
    if (!data) return

    const lista = data.filter(p =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )

    if (ordenacao === 'nome-asc') lista.sort((a, b) => a.title.localeCompare(b.title))
    if (ordenacao === 'nome-desc') lista.sort((a, b) => b.title.localeCompare(a.title))
    if (ordenacao === 'preco-asc') lista.sort((a, b) => Number(a.price) - Number(b.price))
    if (ordenacao === 'preco-desc') lista.sort((a, b) => Number(b.price) - Number(a.price))

    setFilteredData(lista)
  }, [data, search, ordenacao])

  // G. Renderização (os hooks ficam sempre antes destes return)
  if (error) return <p>Falha ao carregar os produtos da loja!</p>
  if (isLoading) return <p>A carregar...</p>
  if (!data) return <p>Sem dados!</p>

  return (
    <>
      <h2>Produtos</h2>

      <input
        type='text'
        placeholder='Pesquisar produto...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className='border rounded px-2 mr-2'
      />

      <select
        value={ordenacao}
        onChange={(e) => setOrdenacao(e.target.value)}
        className='border rounded px-2'
      >
        <option value='nome-asc'>Nome (A-Z)</option>
        <option value='nome-desc'>Nome (Z-A)</option>
        <option value='preco-asc'>Preço (crescente)</option>
        <option value='preco-desc'>Preço (decrescente)</option>
      </select>

      <section className='grid grid-cols-2 gap-4 md:grid-cols-4 mt-4'>
        {filteredData.map(product => (
          <ProdutoCard
            key={product.id}
            product={product}
            onAdd={() => adicionar(product)}
          />
        ))}
      </section>

      <h2 className='mt-6 font-bold'>Carrinho</h2>
      {cart.length === 0 && <p>O carrinho está vazio</p>}
      <section className='grid grid-cols-2 gap-4 md:grid-cols-4'>
        {cart.map((product, index) => (
          <ProdutoCard
            key={index}
            product={product}
            onRemove={() => remover(index)}
          />
        ))}
      </section>
      <p className='mt-2'>Total: {total.toFixed(2)} €</p>

      <input
        type='text'
        placeholder='O seu nome'
        value={name}
        onChange={(e) => setName(e.target.value)}
        className='border rounded px-2 mr-2 mt-2'
      />

      <label className='block mt-2'>
        <input
          type='checkbox'
          checked={student}
          onChange={(e) => setStudent(e.target.checked)}
        />
        {' '}Estudante DEISI
      </label>

      <input
        type='text'
        placeholder='Cupão de desconto'
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
        className='border rounded px-2 mr-2 mt-2'
      />

      <button onClick={comprar} className='border rounded px-3'>Comprar</button>

      {resposta && (
        <section className='mt-4'>
          {resposta.error ? (
            <p>{resposta.error}</p>
          ) : (
            <>
              <p>{resposta.message}</p>
              <p>Total: {resposta.totalCost} €</p>
              <p>Referência: {resposta.reference}</p>
            </>
          )}
        </section>
      )}
    </>
  )
}
