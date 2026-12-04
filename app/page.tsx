import Image from 'next/image'
import Link from 'next/link'
import PostInfo from '@/components/posts/PostInfo'
import { archiveHref, findStories, popularTopics, storyCount } from '@/lib/stories'
import lake from '@/public/static/assets/images/135.jpg'

type SearchParams = Promise<Record<string, string | string[] | undefined>>

function readParam(value: string | string[] | undefined, limit: number) {
  return (Array.isArray(value) ? value[0] : value)?.trim().slice(0, limit) ?? ''
}

const pageSize = 9

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const query = readParam(params.q, 160)
  const topic = readParam(params.topic, 160)
  const results = findStories(query, topic)
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize))
  const requestedPage = Number(readParam(params.page, 12))
  const page = Number.isInteger(requestedPage) ? Math.min(pageCount, Math.max(1, requestedPage)) : 1
  const visibleStories = results.slice((page - 1) * pageSize, page * pageSize)
  const pages = [...new Set([1, page - 1, page, page + 1, pageCount])]
    .filter((number) => number >= 1 && number <= pageCount)
    .sort((a, b) => a - b)
  const topics = topic && !popularTopics.includes(topic) ? [...popularTopics, topic] : popularTopics

  return (
    <main id="main-content" className="shell home">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow">Opinions 阅读档案</p>
          <h1 id="hero-heading">用阅读打开<br /><em>不同的视角。</em></h1>
          <p className="hero-description">从信仰、生活到成长，在 {storyCount.toLocaleString('zh-CN')} 篇文章摘要中找到下一篇想读的内容。</p>
          <a className="button hero-button" href="#articles">浏览文章</a>
        </div>
        <div className="hero-image">
          <Image src={lake} alt="群山和松林环绕着碧绿的湖泊" fill preload sizes="(max-width: 760px) 100vw, 52vw" />
        </div>
      </section>

      <section className="archive" id="articles" aria-labelledby="archive-heading">
        <div className="section-heading">
          <div>
            <h2 id="archive-heading">文章档案</h2>
            <p>{query ? `“${query}”的搜索结果 · ` : ''}{results.length.toLocaleString('zh-CN')} 篇摘要</p>
          </div>
          <form className="search-form" role="search" action="/#articles">
            <label className="sr-only" htmlFor="archive-query">搜索文章</label>
            {topic && <input type="hidden" name="topic" value={topic} />}
            <input key={query} id="archive-query" type="search" name="q" maxLength={160} defaultValue={query} placeholder="搜索标题、作者或主题" />
            <button className="button primary-button" type="submit">搜索</button>
          </form>
        </div>

        <nav className="topics" aria-label="文章主题">
          <Link href={archiveHref({ query })} aria-current={!topic ? 'true' : undefined}>全部主题</Link>
          {topics.map((name) => (
            <Link key={name} href={archiveHref({ query, topic: name })} aria-current={topic === name ? 'true' : undefined}>{name}</Link>
          ))}
        </nav>

        {visibleStories.length ? (
          <div className="post-grid">
            {visibleStories.map((story) => <PostInfo key={story.id} post={story} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h3>没有找到匹配的文章</h3>
            <p>试试其他关键词，或浏览全部主题。</p>
            <Link className="button primary-button" href="/#articles">清除筛选</Link>
          </div>
        )}

        {pageCount > 1 && (
          <nav className="pagination" aria-label="文章分页">
            {page > 1 && <Link href={archiveHref({ query, topic, page: page - 1 })} rel="prev">上一页</Link>}
            {pages.map((number, index) => (
              <span className="page-group" key={number}>
                {index > 0 && number > pages[index - 1] + 1 && <span aria-hidden="true">…</span>}
                {number === page
                  ? <span className="current-page" aria-current="page" aria-label={`第 ${number} 页`}>{number}</span>
                  : <Link href={archiveHref({ query, topic, page: number })} aria-label={`第 ${number} 页`}>{number}</Link>}
              </span>
            ))}
            {page < pageCount && <Link href={archiveHref({ query, topic, page: page + 1 })} rel="next">下一页</Link>}
          </nav>
        )}
      </section>

      <section className="feedback" id="feedback" aria-labelledby="feedback-heading">
        <div>
          <h2 id="feedback-heading">意见与反馈</h2>
          <p>欢迎分享建议、指出问题，或参与已有讨论。</p>
        </div>
        <div className="feedback-actions">
          <a className="button outline-button" href="https://github.com/AmoseCP/opinions/issues/3">查看讨论</a>
          <a className="button primary-button" href="https://github.com/AmoseCP/opinions/issues/new/choose">提交反馈</a>
        </div>
      </section>
    </main>
  )
}
