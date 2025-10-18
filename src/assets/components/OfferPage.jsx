import React, { useEffect } from 'react';
import './OfferPage.css';
import offers from './offerPageData.js';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';

function OfferPage() {
    const dispatch = useDispatch();
    const searchQuery = useSelector((state) => state.search.query.toLowerCase());

    const filteredOffers = searchQuery
        ? offers.filter((item) =>
            item.name.toLowerCase().includes(searchQuery)
        )
        : offers;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [searchQuery]);

    return (
        <div>
            <div className="relative my-1 text-center">
                <h5 className="text-[#cc0001]! text-xl sm:text-2xl md:text-3xl font-semibold my-1 inline-block relative z-10 px-4 bg-white rounded-xl">
                    Up to 50% Offer
                </h5>
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#cc0001] to-transparent z-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 p-6">
                {filteredOffers.map((item) => (
                    <div
                        key={item.id}
                        className="relative bg-gray-800 rounded-md overflow-hidden shadow-md transition-transform duration-300 hover:-translate-y-2"
                    >
                        <div className="absolute top-0 left-0 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-br-md z-10">
                            {item.offer}
                        </div>

                        <div className="h-40 w-full overflow-hidden">
                            <img
                                alt={item.name}
                                className="w-full h-full object-cover"
                                src={item.image}
                            />
                        </div>

                        <div className="p-4 text-center pb-0">
                            <h3 className="text-lg font-bold mb-1 text-white">{item.name}</h3>
                            <p className="text-[#eba414] font-semibold text-xl w-full mb-2">
                                ₹{item.price}.00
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
        </div>
    );
}

export default OfferPage;
