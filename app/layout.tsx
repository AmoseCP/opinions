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
  title: { default: 'Opinions · 阅读档案', template: '%s | Opinions' },
  description: '浏览 Opinions 的文章档案，发现关于信仰、生活与成长的文章摘要。',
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
