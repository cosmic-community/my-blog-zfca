export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-serif text-2xl font-bold mb-2">My Blog</p>
        <p className="text-cream/70 text-sm">© {new Date().getFullYear()} My Blog. Creative stories & insights.</p>
      </div>
    </footer>
  )
}