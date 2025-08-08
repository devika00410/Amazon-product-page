import React from 'react'
import CategoryFilter from "../Components/CategoryFilter";
import ProductList from "../Components/ProductList";

function Content({ products, category, setCategory }) {
  return (
   <div className="p-4">
      <CategoryFilter products={products} setCategory={setCategory} />
      <ProductList products={products} category={category} />
    </div>
    
  )
}

export default Content

