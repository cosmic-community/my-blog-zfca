import Link from 'next/link'
import type { Category } from '@/types'

export default function CategoryList({ categories }: { categories: Category[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(category => (
        <Link
          key={category.id}
          href={`/categories/${category.slug}`}
          className="group bg-teal hover:bg-teal-dark text-cream p-8 rounded-lg transition-colors"
        >
          <h3 className="font-serif text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
            {category.metadata?.name || category.title}
          </h3>
          {category.metadata?.description && (
            <p className="text-cream/80 text-sm">{category.metadata.description}</p>
          )}
        </Link>
      ))}
    </div>
  )
}