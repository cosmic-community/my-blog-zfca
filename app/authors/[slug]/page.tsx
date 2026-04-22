// app/authors/[slug]/page.tsx
import { getAuthorBySlug, getPostsByAuthor, getAllAuthors } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'

export async function generateStaticParams() {
  const authors = await getAllAuthors()
  return authors.map(a => ({ slug: a.slug }))
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) notFound()

  const posts = await getPostsByAuthor(author.id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        {author.metadata?.avatar && (
          <img
            src={`${author.metadata.avatar.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
            alt={author.metadata?.name || author.title}
            className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
          />
        )}
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">
          {author.metadata?.name || author.title}
        </h1>
        {author.metadata?.bio && (
          <p className="text-charcoal/70 text-lg leading-relaxed">{author.metadata.bio}</p>
        )}
        {author.metadata?.email && (
          <p className="text-accent mt-4">
            <a href={`mailto:${author.metadata.email}`} className="hover:text-accent-dark">
              {author.metadata.email}
            </a>
          </p>
        )}
      </div>

      <div>
        <h2 className="font-serif text-3xl font-bold text-charcoal mb-8">Posts by {author.metadata?.name || author.title}</h2>
        {posts.length === 0 ? (
          <p className="text-charcoal/70">No posts by this author yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}