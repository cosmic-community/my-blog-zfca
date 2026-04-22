import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export const metadata = {
  title: 'All Posts - My Blog',
  description: 'Browse all blog posts'
}

export default async function PostsPage() {
  const posts = await getAllPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">All Posts</h1>
        <p className="text-charcoal/70 text-lg">Explore our collection of stories and insights</p>
      </div>

      {posts.length === 0 ? (
        <p className="text-charcoal/70">No posts available.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}