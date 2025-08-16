import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '클라이밍 스토어 - 전문 클라이밍 용품 쇼핑몰',
  description: '안전하고 품질 좋은 클라이밍 장비를 만나보세요. 하네스, 로프, 슈즈, 홀드 등 모든 클라이밍 용품을 한 곳에서!',
  keywords: '클라이밍, 등반, 하네스, 로프, 클라이밍슈즈, 홀드, 볼더링',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}