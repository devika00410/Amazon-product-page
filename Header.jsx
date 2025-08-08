import React from 'react';

function Header() {
    return (
        <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
                <img src='https://www.pngplay.com/wp-content/uploads/3/White-Amazon-Logo-Background-PNG-Image.png' alt='amazonlogo' className='h-15'></img>

            </div>

            {/* Search Bar */}
            <div className="flex-grow mx-4 hidden sm:flex">
                <div className="flex-grow mx-4 hidden sm:flex">
                    <input type="text" placeholder="Search products..." className="w-full px-4 py-2 rounded-l-full text-black focus:outline-none bg-white" />
                    <button className="bg-yellow-400 text-black px-5 rounded-r-full hover:bg-yellow-300">
                        Search
                    </button>
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center space-x-4 text-sm">
                <button className="hover:underline">Sign In</button>
                <button className="hover:underline">Orders</button>
                <button className="flex items-center space-x-1 hover:underline">
                    <span>Cart</span>
                    <span className="text-lg">🛒</span>
                </button>
            </div>
        </header>
    );
}

export default Header;
