import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';
import pizzaData from './pizzaData';

function Pizza() {
    const dispatch = useDispatch();
    const [filterType, setFilterType] = useState("all");

    // 🔍 Get the search query from Redux
    const searchQuery = useSelector((state) => state.search.query.toLowerCase());

    // 🔎 Apply search filter first
    const searchedData = pizzaData.filter(item =>
        item.name.toLowerCase().includes(searchQuery)
    );

    // 🧠 Then apply type filter on search results
    const filteredPizzas = filterType === "all"
        ? searchedData
        : searchedData.filter(pizza => pizza.type === filterType);

    const totalCount = filteredPizzas.length;

    return (
        <div className="min-h-screen text-white p-6">
            <h2 className="text-1xl font-bold text-center mb-4">🍕 Pizza Menu</h2>
            <p className="text-center mb-6 text-gray-400">
                Showing <span className="text-[#eba414] font-semibold">{totalCount}</span> items
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
                {['all', 'chicken', 'veg', 'cheese'].map(type => (
                    <button
                        key={type}
                        onClick={() => setFilterType(type)}
                        className={`px-4 py-2 rounded-full font-semibold transition-all duration-300
                            ${filterType === type
                                ? 'bg-[#eba414] text-black '
                                : 'bg-gray-800 text-white hover:bg-gray-700'}`}
                    >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                ))}
            </div>

            {/* Pizza Grid */}
            {filteredPizzas.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredPizzas.map(pizza => (
                        <div
                            key={pizza.id}
                            className="bg-gray-800 rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-2"
                        >
                            <div className="h-40 w-full overflow-hidden">
                                <img
                                    src={pizza.image}
                                    alt={pizza.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-4 text-center pb-0">
                                <h3 className="text-lg font-bold mb-1 text-white">{pizza.name}</h3>
                                <p className="text-[#eba414] font-semibold text-xl mb-2">₹{pizza.price}</p>
                                <p className="text-gray-300 text-sm line-clamp-2 mb-4">{pizza.description}</p>
                                <button
                                    onClick={() => dispatch(addToCart(pizza))}
                                    className="bg-[#85ad20] hover:bg-[#729c1b] text-white font-bold py-2 px-4 rounded-full transition duration-300"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center text-red-400 mt-8">
                    ❌ No matching pizza found.
                </div>
            )}
        </div>
    );
}

export default Pizza;
