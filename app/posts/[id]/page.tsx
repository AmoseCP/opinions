import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { archiveHref, findStory, storyDate } from '@/lib/stories'

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = findStory((await params).id)
  if (!story) notFound()
  return { title: story.title, description: story.desc }
}

export default async function PostPage({ params }: Props) {
  const story = findStory((await params).id)
  if (!story) notFound()

  return (
    <main id="main-content" className="shell detail">
      <Link className="text-link" href="/#articles">返回文章档案</Link>
      <article className="detail-article">
        <p className="eyebrow">文章摘要</p>
        <h1 lang="en">{story.title}</h1>
        <div className="post-meta">
          <span lang="en">{story.author}</span>
          <time dateTime={story.date.slice(0, 10)}>{storyDate(story.date)}</time>
          <span lang="en">{story.readtime}</span>
        </div>
        {story.desc ? <p className="detail-excerpt" lang="en">{story.desc}</p> : <p className="detail-excerpt">这篇文章暂无摘要。</p>}
        <nav className="topics" aria-label="文章主题">
          {[...new Set(story.tags)].map((tag) => <Link href={archiveHref({ topic: tag })} key={tag} lang="en">{tag}</Link>)}
        </nav>
      </article>
    </main>
  )
}
