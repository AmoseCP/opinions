import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Head from '@/components/head/Head'
import Footer from '@/components/footer/Footer'
import './globals.css'

const geist = localFont({
  src: '../public/static/assets/fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: { default: 'Opinions · 游戏大厅', template: '%s | Opinions' },
  description: '浏览 Opinions 的游戏目录，打开你想玩的游戏。',
}

const setInitialTheme = `try { const theme = localStorage.getItem('opinions-theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme } catch {}`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: setInitialTheme }} /></head>
      <body className={geist.variable}>
        <a className="skip-link" href="#main-content">跳到主要内容</a>
        <Head />
        {children}
        <Footer />
      </body>
    </html>
  )
}
