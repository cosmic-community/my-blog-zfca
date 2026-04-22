import { getAllCategories } from '@/lib/cosmic'
import CategoryList from '@/components/CategoryList'

export const metadata = {
  title: 'Categories - My Blog',
  description: 'Browse posts by category'
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4">Categories</h1>
        <p className="text-charcoal/70 text-lg">Explore content by topic</p>
      </div>

      {categories.length === 0 ? (
        <p className="text-charcoal/70">No categories available.</p>
      ) : (
        <CategoryList categories={categories} />
      )}
    </div>
  )
}