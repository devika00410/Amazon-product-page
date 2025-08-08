import React from 'react'

function ProductCard({ product }) {
    const handleMoreInfo = () => {
        alert(product.description)
    }
    return (
        <div>
            <div className='bg-white p-4 rounded shadow hover:shadow-md flex flex-col'>
                {/* Productimage */}
                <img src={product.image} alt={product.title} className='h-40 mx-auto mb-2 object-contain'></img>
                {/* Product Info */}
                <h3 className='font-semibold text-sm'>{product.title}</h3>
                <p className='text-xs text-gray-500'>{product.category}</p>
                <p className="text-lg font-bold text-green-600">${product.price}</p>

                {/* Buttons */}
                <div className="mt-auto flex gap-2">
                    <button onClick={handleMoreInfo} className="bg-black text-white px-3 py-1 rounded hover:bg-gray-800 text-sm">More Info</button>
                    <button className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500 flex items-center gap-1 text-sm">🛒 Add to Cart</button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard