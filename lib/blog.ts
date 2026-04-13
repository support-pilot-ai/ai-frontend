import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  author: string
  tags: string[]
  readingTime: number
  html: string
}

export interface BlogMeta {
  slug: string
  title: string
  description: string
  date: string
  author: string
  tags: string[]
  readingTime: number
}

export function getBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return []
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .map((f) => f.replace(/\.(mdx?)$/, ''))
}

export function getBlogPost(slug: string): BlogPost | null {
  const extensions = ['.md', '.mdx']
  let filePath: string | null = null
  for (const ext of extensions) {
    const p = path.join(BLOG_DIR, `${slug}${ext}`)
    if (fs.existsSync(p)) {
      filePath = p
      break
    }
  }
  if (!filePath) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  const wordCount = content.split(/\s+/).length
  const readingTime = Math.ceil(wordCount / 200)
  const html = marked(content) as string

  return {
    slug,
    title: data.title ?? slug,
    description: data.description ?? '',
    date: data.date ?? '',
    author: data.author ?? 'AInžinjering',
    tags: data.tags ?? [],
    readingTime,
    html,
  }
}

export function getAllBlogMeta(): BlogMeta[] {
  return getBlogSlugs()
    .map((slug) => {
      const post = getBlogPost(slug)
      if (!post) return null
      const { html: _html, ...meta } = post
      return meta
    })
    .filter((x): x is BlogMeta => x !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  return d.toLocaleDateString('bs-BA', { year: 'numeric', month: 'long', day: 'numeric' })
}
