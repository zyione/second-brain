import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'
import { Sidebar } from '@/components/Sidebar'
import { Header } from '@/components/Header'

const font = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Second Brain',
  description: 'Capture, enrich, and search your thoughts',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${font.className} bg-slate-950 text-slate-50 antialiased`} >
        {children}
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  )
}
