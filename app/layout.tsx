import { ReactNode } from 'react'
import Link from 'next/link'
import Relogio from '@/components/Relogio/Relogio'
import './globals.css'

export const metadata = {
  title: 'React & Next.js',
  description: 'Projeto das aulas de React e Next.js',
}

interface LayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang='pt'>
      <body className='flex flex-col justify-start gap-4 p-20 items-center min-h-screen'>
        <header className='flex flex-col items-center'>
          <h1>React & Next.js</h1>
          <nav className='flex gap-4'>
            <Link href='/'>Intro</Link>
            <Link href='/sobre'>Sobre</Link>
            <Link href='/caracteristicas'>Características</Link>
            <Link href='/tecnologias'>Tecnologias</Link>
            <Link href='/contador'>Contador</Link>
            <Link href='/input'>Input</Link>
            <Link href='/likes'>Likes</Link>
            <Link href='/produtos'>Produtos</Link>
          </nav>
        </header>

        <main className='bg-red-300 p-5 rounded-2xl max-w-2xl min-h-[70vh]'>
          {children}
        </main>

        <footer className='text-center'>
          <p>2026</p>
          <Relogio />
        </footer>
      </body>
    </html>
  )
}
