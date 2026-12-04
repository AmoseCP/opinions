import 'server-only'
import stories from '@/app/db/stories.json'

export type Story = (typeof stories)[number]

const published = stories
  .filter((story) => story.status === 'published')
  .sort((first, second) => second.date.localeCompare(first.date) || first.id - second.id)

const topicCounts = new Map<string, number>()
for (const story of published) {
  for (const tag of new Set(story.tags)) {
    topicCounts.set(tag, (topicCounts.get(tag) ?? 0) + 1)
  }
}

export const popularTopics = [...topicCounts.entries()]
  .sort(([first, a], [second, b]) => b - a || first.localeCompare(second))
  .slice(0, 7)
  .map(([name]) => name)

export const storyCount = published.length

export function findStory(id: string) {
  return published.find((story) => String(story.id) === id)
}

export function findStories(query: string, topic: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return published.filter((story) => {
    if (topic && !story.tags.includes(topic)) return false
    if (!words.length) return true

    const text = [story.title, story.desc, story.author, ...story.tags].join(' ').toLowerCase()
    return words.every((word) => text.includes(word))
  })
}

export function storyDate(date: string) {
  return new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeZone: 'UTC' })
    .format(new Date(date.slice(0, 10)))
}

export function archiveHref({ query = '', topic = '', page = 1 } = {}) {
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  if (topic) params.set('topic', topic)
  if (page > 1) params.set('page', String(page))
  const search = params.toString()
  return search ? `/?${search}#articles` : '/#articles'
}
