import React, { useState, useEffect } from 'react';
import menuData from './menuData.js'; // Make sure your data file is correct
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';

function Menu() {
    const dispatch = useDispatch();
    const [filter, setFilter] = useState('all');
    const [meatType, setMeatType] = useState(null);
    const [priceFilter, setPriceFilter] = useState('all');
    const [visibleCount, setVisibleCount] = useState(30);

    const searchQuery = useSelector((state) =>
        state.search.query.toLowerCase()
    );

    // 🔍 1. Search Filter
    const searchedData = menuData.filter((item) =>
        item.name.toLowerCase().includes(searchQuery)
    );

    // 🥗 2. Category and Meat Type Filter
    const categoryFilteredItems = searchedData.filter((item) => {
        if (filter === 'all') return true;
        if (item.category !== filter) return false;
        if (filter === 'non-veg' && meatType) {
            return item.type === meatType;
        }
        return true;
    });

    // 💸 3. Price Filter
    const priceFilteredItems = categoryFilteredItems.filter((item) => {
        switch (priceFilter) {
            case 'under-200':
                return item.price < 200;
            case '200-400':
                return item.price >= 200 && item.price <= 400;
            case '400-600':
                return item.price > 400 && item.price <= 600;
            case 'above-600':
                return item.price > 600;
            default:
                return true;
        }
    });

    // 📦 4. Load More Logic
    const visibleItems = priceFilteredItems.slice(0, visibleCount);
    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 30);
    };

    // 🔁 Reset visible count when filters change
    useEffect(() => {
        setVisibleCount(30);
    }, [filter, meatType, priceFilter, searchQuery]);

    return (
        <div className="min-h-screen text-white p-6">
            <h2 className="text-1xl font-bold text-center mb-4">🍽️ Menu</h2>

            <p className="text-center mb-6 text-gray-400">
                Showing{' '}
                <span className="text-[#eba414] font-semibold">{visibleItems.length}</span> of{' '}
                <span className="text-[#eba414] font-semibold">{priceFilteredItems.length}</span> dishes
            </p>

            {/* 🔘 Filters */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 flex-wrap">
                {/* Category Buttons */}
                <div className="flex flex-wrap gap-2">
                    {['all', 'veg', 'non-veg'].map((option) => (
                        <button
                            key={option}
                            onClick={() => {
                                setFilter(option);
                                setMeatType(null);
                            }}
                            className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${filter === option
                                ? 'bg-[#eba414] text-black'
                                : 'bg-gray-800 text-white border-gray-600 hover:bg-gray-700'
                                }`}
                        >
                            {option.charAt(0).toUpperCase() + option.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Meat Type Dropdown */}
                {filter === 'non-veg' && (
                    <div className="relative inline-block w-36">
                        <select
                            value={meatType || ''}
                            onChange={(e) => setMeatType(e.target.value || null)}
                            className="appearance-none w-full bg-gray-800 text-white py-2 pl-4 pr-6  focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        >
                            <option value="">All Meats</option>
                            <option value="chicken">Chicken</option>
                            <option value="mutton">Mutton</option>
                            <option value="fish">Fish</option>
                            <option value="beef">Beef</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-white select-none">
                            ▼
                        </div>
                    </div>
                )}

                {/* Price Filter */}
                <div className="relative inline-block w-40">
                    <select
                        value={priceFilter}
                        onChange={(e) => setPriceFilter(e.target.value)}
                        className="appearance-none w-full bg-gray-800 text-white py-2 pl-4 pr-6  focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                    >
                        <option value="all">All Prices</option>
                        <option value="under-200">Under ₹200</option>
                        <option value="200-400">₹200 - ₹400</option>
                        <option value="400-600">₹400 - ₹600</option>
                        <option value="above-600">Above ₹600</option>
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-white select-none">
                        ▼
                    </div>
                </div>
            </div>

            {/* 🧾 Menu Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {visibleItems.map((item) => (
                    <div
                        key={item.id}
                        className="bg-gray-800 rounded-md overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-2"
                    >
                        <div className="h-40 w-full overflow-hidden">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-4 text-center pb-0">
                            <h3 className="text-lg font-bold mb-1 text-white">{item.name}</h3>
                            <p className="text-[#eba414] font-semibold text-xl mb-2">
                                ₹{item.price}
                            </p>
                            <p className="text-gray-300 text-sm line-clamp-2 mb-4">
                                {item.description}
                            </p>
                            <button
                                onClick={() => dispatch(addToCart(item))}
                                className="bg-[#85ad20] hover:bg-[#729c1b] text-white font-bold py-2 px-4 rounded-full transition duration-300"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ⬇️ Load More Button */}
            {visibleCount < priceFilteredItems.length && (
                <div className="text-center mt-8">
                    <button
                        onClick={handleLoadMore}
                        className="bg-[#eba414] hover:bg-[#d89c0a] text-black font-bold py-2 px-6 rounded-full transition duration-300"
                    >
                        Load More
                    </button>
                </div>
            )}
        </div>
    );
}

export default Menu;
