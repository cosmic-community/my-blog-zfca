import Link from 'next/link'
import type { Post } from '@/types'

export default function PostCard({ post }: { post: Post }) {
  const category = post.metadata?.categories?.[0]
  const author = post.metadata?.author

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        {post.metadata?.featured_image && (
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={`${post.metadata.featured_image.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-6 flex-1 flex flex-col">
          {category && (
            <span className="inline-block text-xs font-medium text-accent uppercase tracking-wider mb-2">
              {category.metadata?.name || category.title}
            </span>
          )}
          <h3 className="font-serif text-xl font-bold text-charcoal mb-3 group-hover:text-teal transition-colors leading-tight">
            {post.title}
          </h3>
          <div className="mt-auto flex items-center justify-between text-sm text-charcoal/60 pt-4">
            {author && (
              <span>{author.metadata?.name || author.title}</span>
            )}
            {post.metadata?.publication_date && (
              <time>
                {new Date(post.metadata.publication_date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </time>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}