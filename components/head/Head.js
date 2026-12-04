import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Head() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Opinions 首页">
          <span className="brand-mark" aria-hidden="true"><span /><span /></span>
          <span>Opinions</span>
        </Link>
        <nav className="site-nav" aria-label="网站导航">
          <Link href="/#articles">文章</Link>
          <Link href="/#feedback">反馈</Link>
          <Link href="/auth/login">账户</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
