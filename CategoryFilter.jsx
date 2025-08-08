import React from 'react'

function CategoryFilter({ products, setCategory }) {
const categories = ["All", ...new Set(products.map((p) => p.category))];
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((cat) => (
        <button key={cat} onClick={() => setCategory(cat)} className="bg-white border px-4 py-1 rounded shadow hover:bg-yellow-300">
          {cat}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter