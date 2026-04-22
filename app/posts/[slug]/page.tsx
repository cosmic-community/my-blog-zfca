// app/posts/[slug]/page.tsx
import { getPostBySlug, getAllPosts } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map(post => ({ slug: post.slug }))
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const author = post.metadata?.author
  const categories = post.metadata?.categories || []

  return (
    <article className="bg-cream">
      {post.metadata?.featured_image && (
        <div className="w-full h-[50vh] md:h-[70vh] relative overflow-hidden">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=2400&h=1400&fit=crop&auto=format,compress`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="inline-block text-sm font-medium text-accent uppercase tracking-wider hover:text-accent-dark"
              >
                {cat.metadata?.name || cat.title}
              </Link>
            ))}
          </div>
        )}

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal mb-6 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 mb-10 pb-10 border-b border-charcoal/10">
          {author && (
            <Link href={`/authors/${author.slug}`} className="flex items-center gap-3 group">
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-12 h-12 rounded-full object-cover"
                />
              )}
              <div>
                <p className="font-medium text-charcoal group-hover:text-teal transition-colors">
                  {author.metadata?.name || author.title}
                </p>
                {post.metadata?.publication_date && (
                  <p className="text-sm text-charcoal/60">
                    {new Date(post.metadata.publication_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                )}
              </div>
            </Link>
          )}
        </div>

        {post.metadata?.content && (
          <div
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-charcoal prose-p:text-charcoal/80 prose-a:text-accent hover:prose-a:text-accent-dark"
            dangerouslySetInnerHTML={{ __html: post.metadata.content }}
          />
        )}

        {post.metadata?.tags && (
          <div className="mt-12 pt-8 border-t border-charcoal/10">
            <p className="text-sm text-charcoal/60">
              <span className="font-medium text-charcoal">Tags:</span> {post.metadata.tags}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}