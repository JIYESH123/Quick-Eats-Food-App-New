import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
} from '../../Features/Cart/cartSlice';

import {
    ShoppingCartIcon as CartSolid,
} from '@heroicons/react/24/solid';

const CartPage = () => {
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    // Safely calculate totalAmount
    const totalAmount = cartItems.reduce((total, item) => {
        const price = parseFloat(item.price) || 0;
        const quantity = parseInt(item.quantity) || 0;
        return total + price * quantity;
    }, 0);

    if (cartItems.length === 0) {
        return (
            <div className="text-center text-white p-10">
                <h2 className="text-2xl font-semibold mb-4">🛒 Your Cart is Empty</h2>
            </div>
        );
    }

    return (
        <div className="p-6 min-h-screen text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <p className="text-2xl font-bold text-white">🛒 Your Cart</p>

                {/* Clear Cart Button */}
                <button
                    onClick={() => dispatch(clearCart())}
                    className="flex items-center gap-2 bg-[#eba414] hover:bg-[#eba414] text-white font-medium px-4 py-2 rounded"
                >
                    <CartSolid className="h-6 w-6" />
                    <span>Clear Cart</span>
                </button>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
                {cartItems.map((item) => (
                    <div
                        key={item.id}
                        className="flex flex-col sm:flex-row gap-4 bg-gray-800 rounded-lg p-3 items-center shadow-sm"
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded-md"
                        />
                        <div className="flex-1">
                            <h3 className="text-xl font-semibold">{item.name}</h3>
                            <p className="text-[#eba414]">
                                ₹{parseFloat(item.price).toFixed(2)} x {item.quantity}
                            </p>
                            <div className="flex items-center mt-2 gap-3 flex-wrap">
                                <button
                                    onClick={() => dispatch(decreaseQuantity(item.id))}
                                    className="px-3 py-1 bg-[#eba414] text-white rounded hover:bg-[#eba414]"
                                >
                                    -
                                </button>
                                <span className="font-bold">{item.quantity}</span>
                                <button
                                    onClick={() => dispatch(increaseQuantity(item.id))}
                                    className="px-3 py-1 bg-[#85ad20] text-white rounded hover:bg-[#85ad20]"
                                >
                                    +
                                </button>
                                <button
                                    onClick={() => dispatch(removeFromCart(item.id))}
                                    className="ml-4 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Total & Checkout */}
            <div className="mt-6">
                <p className="text-2xl font-bold text-[#eba414]">
                    Total: ₹{totalAmount.toFixed(2)}
                </p>
                <button
                    onClick={() => navigate('/home/checkout')}
                    className="mt-2 px-6 py-2 bg-[#85ad20] hover:bg-[#85ad20] text-white rounded font-bold"
                >
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default CartPage;
