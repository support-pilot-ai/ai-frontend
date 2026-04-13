import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllBlogMeta, formatDate } from '@/lib/blog'
import { site } from '@/lib/site-config'
import { SiteNav } from '@/components/landing/SiteNav'
import { SiteFooter } from '@/components/landing/SiteFooter'

export const metadata: Metadata = {
  title: 'Blog — AI, automatizacija i poslovni savjeti',
  description:
    'Praktični članci o AI konsaltingu, automatizaciji poslovnih procesa i digitalnoj transformaciji za mala i srednja preduzeća.',
  alternates: { canonical: `${site.seo.url.replace(/\/$/, '')}/blog` },
  openGraph: {
    title: 'Blog — AInžinjering',
    description:
      'Praktični članci o AI konsaltingu, automatizaciji i digitalnoj transformaciji za MSP.',
    url: `${site.seo.url.replace(/\/$/, '')}/blog`,
    type: 'website',
  },
}

export default function BlogPage() {
  const posts = getAllBlogMeta()

  return (
    <>
      <SiteNav />
      <main className="blog-listing-page">
        <div className="blog-listing-inner">
          <header className="blog-listing-header">
            <span className="section-tag">Blog</span>
            <h1>AI, automatizacija i poslovni savjeti</h1>
            <p className="blog-listing-lead">
              Praktični članci o tome kako mala i srednja preduzeća mogu koristiti AI i automatizaciju
              da uštede vrijeme i poboljšaju poslovne rezultate.
            </p>
          </header>

          {posts.length === 0 ? (
            <p className="blog-empty">Uskoro novi članci.</p>
          ) : (
            <ul className="blog-posts-list">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="blog-post-card">
                    <div className="blog-post-meta">
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                      <span className="blog-reading-time">{post.readingTime} min čitanja</span>
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.description}</p>
                    <div className="blog-post-tags">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="blog-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="blog-read-more">Pročitajte članak →</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
