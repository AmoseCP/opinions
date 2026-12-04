import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link href="/" className="footer-brand">Opinions</Link>
        <a href="https://github.com/AmoseCP/opinions">GitHub</a>
      </div>
    </footer>
  )
}
