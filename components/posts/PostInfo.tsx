import Link from 'next/link'
import { archiveHref, storyDate, type Story } from '@/lib/stories'

export default function PostInfo({ post }: { post: Story }) {
  return (
    <article className="post-card">
      {post.tags[0] && <Link className="post-topic" href={archiveHref({ topic: post.tags[0] })} lang="en">{post.tags[0]}</Link>}
      <h3 lang="en"><Link href={`/posts/${post.id}`} prefetch={false}>{post.title}</Link></h3>
      {post.desc && <p className="post-excerpt" lang="en">{post.desc}</p>}
      <div className="post-meta">
        <span lang="en">{post.author}</span>
        <time dateTime={post.date.slice(0, 10)}>{storyDate(post.date)}</time>
        <span lang="en">{post.readtime}</span>
      </div>
    </article>
  )
}
