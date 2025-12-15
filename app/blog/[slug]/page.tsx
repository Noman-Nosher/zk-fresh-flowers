import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiCalendar, FiUser, FiArrowLeft } from 'react-icons/fi'
import blogPosts from '@/content/blog-posts.json'
import siteConfig from '@/content/site-config.json'

interface PageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return blogPosts.posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = blogPosts.posts.find((p) => p.slug === params.slug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default function BlogPostPage({ params }: PageProps) {
  const post = blogPosts.posts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  // Format content with basic markdown-like formatting
  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        const text = paragraph.replace(/\*\*/g, '')
        return (
          <h3 key={index} className="text-2xl font-bold mt-6 mb-3">
            {text}
          </h3>
        )
      }
      if (paragraph.startsWith('- ')) {
        const items = paragraph.split('\n').filter((item) => item.startsWith('- '))
        return (
          <ul key={index} className="list-disc list-inside space-y-2 mb-4">
            {items.map((item, idx) => (
              <li key={idx} className="text-gray-700">
                {item.replace(/^-\s+/, '')}
              </li>
            ))}
          </ul>
        )
      }
      return (
        <p key={index} className="mb-4 text-gray-700 leading-relaxed">
          {paragraph}
        </p>
      )
    })
  }

  return (
    <div className="pt-20">
      {/* Breadcrumb */}
      <section className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-primary-600">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link href="/blog" className="text-gray-600 hover:text-primary-600">
              Blog
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900">{post.title}</span>
          </nav>
        </div>
      </section>

      {/* Article */}
      <article className="section-padding">
        <div className="container-custom max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-6"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          <div className="mb-6">
            <span className="inline-block bg-primary-100 text-primary-700 text-sm font-semibold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
            <div className="flex items-center gap-4 text-gray-600 mb-6">
              <span className="flex items-center gap-2">
                <FiCalendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              <span className="flex items-center gap-2">
                <FiUser className="w-4 h-4" />
                {post.author}
              </span>
            </div>
          </div>

          <div className="relative h-96 mb-8 rounded-lg overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>

          <div className="prose prose-lg max-w-none">
            {formatContent(post.content)}
          </div>

          {/* Tags */}
          <div className="mt-8 pt-8 border-t">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Need Flowers?</h2>
          <p className="text-lg text-gray-600 mb-6">
            Ready to order fresh flowers? Contact us today!
          </p>
          <Link href="/contact" className="btn-primary">
            Order Now
          </Link>
        </div>
      </section>
    </div>
  )
}

