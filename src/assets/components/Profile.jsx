import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';
import { useNavigate } from 'react-router-dom';
import menuData from './menuData';  // adjust path if needed
import { PlusCircleIcon, TrashIcon } from '@heroicons/react/24/solid';

const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        const storedOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];

        if (!storedUser) {
            navigate('/login');
            return;
        }

        setUser(storedUser);

        // Log to debug
        console.log('Loaded orders from storage:', storedOrders);

        setOrders(storedOrders);
    }, [navigate]);

    const handleAddToCart = (itemId) => {
        const product = menuData.find(item => item.id === itemId);
        if (product) {
            dispatch(addToCart(product));
        }
    };



    const handleRemoveOrder = (orderId) => {
        console.log('Removing order with id:', orderId);
        const updated = orders.filter(order => order.id !== orderId);
        console.log('Updated orders:', updated);
        setOrders(updated);
        localStorage.setItem('orderHistory', JSON.stringify(updated));
    };
    const handleRemoveItemFromOrder = (orderId, itemId) => {
        const updatedOrders = orders.map(order => {
            if (order.id === orderId) {
                return {
                    ...order,
                    items: order.items.filter(item => item.id !== itemId),
                };
            }
            return order;
        }).filter(order => order.items.length > 0); // Remove empty orders

        setOrders(updatedOrders);
        localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));
    };


    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) {
        return null;  // or a loading spinner
    }

    // Avatar first letter logic
    const nameKey = user.fullName ?? user.fullname ?? user.name;  // try different keys
    const avatarLetter = nameKey && nameKey.length > 0
        ? nameKey.charAt(0).toUpperCase()
        : 'U';

    return (
        <div className="min-h-screen bg-black text-white px-6 py-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#eba414] rounded-full flex items-center justify-center text-black text-2xl font-bold">
                        {avatarLetter}
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold">
                            {user.fullName ?? user.fullname ?? user.name}
                        </h3>
                        <p className="text-gray-400">{user.email}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="bg-[#eba414] hover:bg-[#eba414] px-4 py-2  rounded rounded-md text-white font-medium"
                >
                    Logout
                </button>
            </div>

            {/* Order History */}
            <h3 className="text-2xl font-bold mb-6 border-gray-700 pb-2">🧾 Order History</h3>

            {orders.length === 0 ? (
                <p className="text-gray-500">No previous orders found.</p>
            ) : (
                <div className="space-y-4">
                    {orders.map((order, index) => (
                        <div
                            key={order.id ?? index}
                            className="bg-gray-800 p-3 rounded-lg shadow-sm space-y-4"
                        >
                            <div className="flex justify-between items-center mb-2">
                                <p className="text-xl font-semibold mb-0">
                                    Order #{index + 1}
                                </p>
                                <button
                                    onClick={() => handleRemoveOrder(order.id)}
                                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm text-white"
                                >
                                    Remove Order
                                </button>
                            </div>

                            <div className="space-y-4">
                                {order.items.map((orderedItem) => {
                                    const product = menuData.find(item => item.id === orderedItem.id);
                                    if (!product) return null;

                                    return (
                                        <div
                                            key={orderedItem.id}
                                            className="flex flex-col sm:flex-row sm:items-center justify-between bg-gray-900 p-3 rounded-md"
                                        >
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={product.image}
                                                    alt={product.name}
                                                    className="w-16 h-16 object-cover rounded-md"
                                                />
                                                <div>
                                                    <h6 className="text-md font-bold">{product.name}</h6>
                                                    <p className="text-[#eba414]">
                                                        ₹{product.price} × {orderedItem.quantity}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex gap-2 mt-3 sm:mt-0">
                                                <PlusCircleIcon
                                                    onClick={() => handleAddToCart(product.id)}
                                                    className="h-6 w-6 text-[#85ad20] hover:text-[#85ad20] cursor-pointer"
                                                    title="Add to Cart"
                                                />
                                                <TrashIcon
                                                    onClick={() => handleRemoveItemFromOrder(order.id, product.id)}
                                                    className="h-6 w-6 text-[#eba414] hover:text-[#eba414] cursor-pointer"
                                                    title="Remove from Order"
                                                />
                                            </div>

                                        </div>
                                    );
                                })}
                            </div>


                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Profile;
