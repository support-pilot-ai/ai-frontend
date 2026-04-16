import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBlogPost, getBlogSlugs, formatDate } from '@/lib/blog'
import { site } from '@/lib/site-config'
import { SiteNav } from '@/components/landing/SiteNav'
import { SiteFooter } from '@/components/landing/SiteFooter'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  const base = site.seo.url.replace(/\/$/, '')
  const url = `${base}/blog/${slug}`

  const ogImage = `${base}/opengraph-image`

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      siteName: site.brand.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const base = site.seo.url.replace(/\/$/, '')
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: site.brand.name,
      url: site.seo.url,
    },
    datePublished: post.date,
    dateModified: post.date,
    url: `${base}/blog/${slug}`,
    inLanguage: 'bs',
    keywords: post.tags.join(', '),
  }

  return (
    <>
      <SiteNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="blog-post-page">
        <article className="blog-post-inner">
          <Link href="/blog" className="legal-back">
            ← Nazad na blog
          </Link>

          <header className="blog-post-header">
            <div className="blog-post-meta">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span className="blog-reading-time">{post.readingTime} min čitanja</span>
              <span className="blog-author">— {post.author}</span>
            </div>
            <h1>{post.title}</h1>
            <p className="blog-post-description">{post.description}</p>
            <div className="blog-post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="blog-tag">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          <footer className="blog-post-footer">
            <div className="blog-cta-box">
              <p>
                <strong>Imate sličan problem u vašem poslovanju?</strong> Zakažite besplatan
                30-minutni razgovor — identificiramo konkretne prilike za automatizaciju bez obaveza.
              </p>
              <Link href="/#kontakt" className="btn-primary">
                Zakažite razgovor →
              </Link>
            </div>
            <Link href="/blog" className="legal-back" style={{ marginTop: '2rem', display: 'inline-block' }}>
              ← Svi članci
            </Link>
          </footer>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
