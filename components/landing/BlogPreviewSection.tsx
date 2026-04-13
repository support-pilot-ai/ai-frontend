import Link from 'next/link'
import { getAllBlogMeta, formatDate } from '@/lib/blog'
import { FadeIn } from './FadeIn'

export function BlogPreviewSection() {
  const posts = getAllBlogMeta().slice(0, 3)
  if (posts.length === 0) return null

  return (
    <section className="blog-preview-section" aria-labelledby="blog-preview-heading">
      <div className="section-inner">
        <FadeIn>
          <span className="section-tag">Blog</span>
          <h2 id="blog-preview-heading">Savjeti i uvidi iz prakse</h2>
          <p className="section-lead">
            Praktični članci o AI, automatizaciji i tome kako kompanije stvarno koriste ove alate.
          </p>
        </FadeIn>
        <FadeIn staggerIndex={1}>
          <ul className="blog-preview-grid">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="blog-preview-card">
                  <div className="blog-post-meta">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span className="blog-reading-time">{post.readingTime} min</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span className="blog-read-more">Pročitajte →</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="blog-preview-all">
            <Link href="/blog" className="btn-ghost">
              Svi članci →
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
