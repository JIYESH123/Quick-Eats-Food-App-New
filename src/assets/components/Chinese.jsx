import React, { useState } from 'react';
import chineseData from './chineseData'; // Your chinese JSON file
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';

function Chinese() {
    const dispatch = useDispatch();
    const [filterType, setFilterType] = useState("all");
    const searchQuery = useSelector((state) => state.search.query.toLowerCase());

    // 🔎 Apply search filter first
    const searchedData = chineseData.filter(item =>
        item.name.toLowerCase().includes(searchQuery)
    );
    const filteredchinese = filterType === "all"
        ? searchedData
        : searchedData.filter(chinese => chinese.category === filterType);

    const totalCount = chineseData.length;
    return (
        <div>
            <div className="min-h-screen text-white p-6">
                <h2 className="text-1xl font-bold text-center mb-4">🍜 Chinese Menu</h2>
                <p className="text-center mb-6 text-gray-400">
                    Total Dishes: <span className="text-[#eba414] font-semibold">{totalCount}</span>
                </p>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {['all', 'non-veg', 'veg'].map(type => (
                        <button
                            key={type}
                            onClick={() => setFilterType(type)}
                            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300
                            ${filterType === type
                                    ? 'bg-[#eba414] text-black border-[#eba414]'
                                    : 'bg-gray-800 text-white border-gray-600 hover:bg-gray-700'}`}
                        >
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                    ))}
                </div>

                {/* chinese Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredchinese.map(chinese => (
                        <div
                            key={chinese.id}
                            className="bg-gray-800  rounded-md overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-2"
                        >
                            <div className="h-40 w-full overflow-hidden">
                                <img
                                    src={chinese.image}
                                    alt={chinese.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-4 text-center pb-0">
                                <h3 className="text-lg font-bold mb-1 text-white">{chinese.name}</h3>
                                <p className="text-[#eba414] font-semibold text-xl mb-2">₹{chinese.price}</p>
                                <p className="text-gray-300 text-sm line-clamp-2 mb-4">{chinese.description}</p>
                                <button onClick={() => dispatch(addToCart(chinese))} className="bg-[#85ad20] hover:bg-[#729c1b] text-white font-bold py-2 px-4 rounded-full transition duration-300">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Chinese

