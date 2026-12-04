import Link from 'next/link'

export default function NotFound() {
  return (
    <main id="main-content" className="shell detail">
      <div className="empty-state">
        <h1>找不到这个页面</h1>
        <p>你可以返回文章档案继续浏览。</p>
        <Link className="button primary-button" href="/#articles">浏览文章</Link>
      </div>
    </main>
  )
}
