import { getAllPosts, getAllCategories } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import PostCard from '@/components/PostCard'
import CategoryList from '@/components/CategoryList'
import Link from 'next/link'

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getAllPosts(),
    getAllCategories()
  ])

  const featuredPost = posts[0]
  const otherPosts = posts.slice(1)

  return (
    <>
      <Hero />
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {featuredPost && (
          <div className="mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-8">Featured Story</h2>
            <Link href={`/posts/${featuredPost.slug}`} className="group block">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {featuredPost.metadata?.featured_image && (
                  <div className="overflow-hidden rounded-lg aspect-[4/3]">
                    <img
                      src={`${featuredPost.metadata.featured_image.imgix_url}?w=1200&h=900&fit=crop&auto=format,compress`}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <div>
                  {featuredPost.metadata?.categories && featuredPost.metadata.categories.length > 0 && (
                    <span className="inline-block text-sm font-medium text-accent mb-3 uppercase tracking-wider">
                      {featuredPost.metadata.categories[0]?.metadata?.name || featuredPost.metadata.categories[0]?.title}
                    </span>
                  )}
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-4 group-hover:text-teal transition-colors">
                    {featuredPost.title}
                  </h3>
                  {featuredPost.metadata?.publication_date && (
                    <p className="text-teal-light text-sm mb-4">
                      {new Date(featuredPost.metadata.publication_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  )}
                  {featuredPost.metadata?.author && (
                    <p className="text-charcoal/70">
                      By <span className="font-medium">{featuredPost.metadata.author.metadata?.name || featuredPost.metadata.author.title}</span>
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </div>
        )}

        {categories.length > 0 && (
          <div className="mb-16">
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">Explore Categories</h2>
            <CategoryList categories={categories} />
          </div>
        )}

        {otherPosts.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-8">Latest Posts</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map(post => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {posts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-charcoal/70 text-lg">No posts yet. Check back soon!</p>
          </div>
        )}
      </section>
    </>
  )
}