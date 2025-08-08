import React from 'react'
import ProductCard from './ProductCard'

function ProductList({products,category}) {
    const filtered= category === "All" ?products:products.filter((p)=>p.category === category);
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
        {filtered.map((product)=>(
         <ProductCard key={product.id} product={product}/>   
        ))}

    </div>
  )
}

export default ProductList