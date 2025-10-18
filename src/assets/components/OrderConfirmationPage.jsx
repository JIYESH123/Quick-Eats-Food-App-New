import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../Features/Cart/cartSlice'; // Adjust path if needed

const OrderConfirmationPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [orderId, setOrderId] = useState('');
    const [dateTime, setDateTime] = useState({ date: '', time: '' });

    useEffect(() => {
        // Clear cart on confirmation page load
        dispatch(clearCart());

        // Generate a mock order ID
        const generateOrderId = () => {
            return 'ORD-' + Math.floor(100000 + Math.random() * 900000);
        };

        // Get current date and time
        const now = new Date();
        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();

        setOrderId(generateOrderId());
        setDateTime({ date, time });
    }, [dispatch]);

    return (
        <div className="min-h-screen text-white flex items-center justify-center p-6">
            <div className="bg-gray-800 p-8 rounded-lg shadow-2xl max-w-xl w-full text-center space-y-6 ">
                <h2 className="text-1xl font-bold text-center mb-4">🎉 Place Order</h2>

                <p className="text-lg text-[#85ad20] font-semibold">
                    Your order has been placed successfully!
                </p>

                <div className="text-left space-y-2 bg-gray-700 rounded-md p-4">
                    <p><span className="font-bold text-[#eba414]">Order ID:</span> <span className="font-bold text-darkbold">{orderId}</span></p>
                    <p><span className="font-bold text-[#eba414]">Date:</span> <span className="font-bold text-darkbold">{dateTime.date}</span></p>
                    <p><span className="font-bold text-[#eba414]">Time:</span><span className="font-bold text-darkbold"> {dateTime.time}</span></p>
                    <p><span className="font-bold text-[#eba414]">Status:</span><span className="font-bold text-darkbold"> Confirmed</span></p>
                </div>

                <div className="flex justify-center gap-4 pt-4">
                    <button
                        onClick={() => navigate('/home')}
                        className="px-6 py-2 bg-[#eba414] hover:bg-[#eba414]  text-white font-bold transition duration-200"
                    >
                        Close
                    </button>

                    <button
                        onClick={() => navigate('/home/menu')}
                        className="px-6 py-2 bg-[#85ad20] hover:bg-[#85ad20]  text-white font-bold transition duration-200"
                    >
                        Order Again
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;
