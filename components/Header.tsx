import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-cream border-b border-charcoal/10 sticky top-0 z-40 backdrop-blur-sm bg-cream/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-serif text-2xl font-bold text-charcoal hover:text-teal transition-colors">
            My Blog
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-charcoal/80 hover:text-charcoal font-medium transition-colors">Home</Link>
            <Link href="/posts" className="text-charcoal/80 hover:text-charcoal font-medium transition-colors">Posts</Link>
            <Link href="/authors" className="text-charcoal/80 hover:text-charcoal font-medium transition-colors">Authors</Link>
            <Link href="/categories" className="text-charcoal/80 hover:text-charcoal font-medium transition-colors">Categories</Link>
          </nav>
          <nav className="md:hidden flex items-center gap-4 text-sm">
            <Link href="/posts" className="text-charcoal/80 hover:text-charcoal">Posts</Link>
            <Link href="/authors" className="text-charcoal/80 hover:text-charcoal">Authors</Link>
            <Link href="/categories" className="text-charcoal/80 hover:text-charcoal">Categories</Link>
          </nav>
        </div>
      </div>
    </header>
  )
}