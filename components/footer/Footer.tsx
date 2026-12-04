import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer" id="feedback">
      <div className="shell footer-inner">
        <Link href="/" className="footer-brand">Opinions</Link>
        <nav className="site-nav" aria-label="反馈和源代码">
          <a href="https://github.com/AmoseCP/opinions/issues/3">查看讨论</a>
          <a href="https://github.com/AmoseCP/opinions/issues/new/choose">提交反馈</a>
          <a href="https://github.com/AmoseCP/opinions">GitHub</a>
        </nav>
      </div>
    </footer>
  )
}
