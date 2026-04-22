import { getAllAuthors } from '@/lib/cosmic'
import Link from 'next/link'

export const metadata = {
  title: 'Authors - My Blog',
  description: 'Meet our talented authors'
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">Our Authors</h1>
        <p className="text-charcoal/70 text-lg">The creative minds behind our stories</p>
      </div>

      {authors.length === 0 ? (
        <p className="text-charcoal/70">No authors available.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map(author => (
            <Link
              key={author.id}
              href={`/authors/${author.slug}`}
              className="group bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-shadow text-center"
            >
              {author.metadata?.avatar && (
                <img
                  src={`${author.metadata.avatar.imgix_url}?w=240&h=240&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
              )}
              <h2 className="font-serif text-xl font-bold text-charcoal group-hover:text-teal transition-colors mb-2">
                {author.metadata?.name || author.title}
              </h2>
              {author.metadata?.bio && (
                <p className="text-charcoal/70 text-sm line-clamp-3">{author.metadata.bio}</p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}