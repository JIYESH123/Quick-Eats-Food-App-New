import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../Features/Cart/cartSlice';
import { toast } from 'react-hot-toast';

const CheckoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector((state) => state.cart.items);

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        zip: '',
        phone: '',
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';

        if (!formData.zip.trim()) {
            newErrors.zip = 'Zip code is required';
        } else if (!/^\d{5,6}$/.test(formData.zip)) {
            newErrors.zip = 'Zip code must be 5 or 6 digits';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = 'Phone number must be 10 digits';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        setErrors({ ...errors, [name]: '' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        // Save the order to localStorage
        const newOrder = {
            date: new Date().toISOString(),
            deliveryDetails: formData,
            items: cartItems.map((item) => ({
                id: item.id,
                quantity: item.quantity,
            })),
        };

        const previousOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];
        const updatedOrders = [...previousOrders, newOrder];
        const existingOrders = JSON.parse(localStorage.getItem('orderHistory')) || [];
        localStorage.setItem('orderHistory', JSON.stringify([...existingOrders, newOrder]));

        localStorage.setItem('orderHistory', JSON.stringify(updatedOrders));

        // Clear the cart
        dispatch(clearCart());

        // Toast success
        toast.success('✅ Order placed successfully!');

        // Navigate to order success or profile page
        navigate('/home/order');
    };

    return (
        <div className="min-h-screen text-white p-6">
            <h2 className="text-1xl font-bold text-center mb-4">🚚 Checkout</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
                {/* Form Section */}
                <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-lg space-y-5">
                    <h3 className="text-2xl font-semibold mb-2">Delivery Details</h3>

                    {/* Full Name */}
                    <div>
                        <input
                            type="text"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="w-full p-2.5 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        />
                        {errors.fullName && <p className="text-red-400 mt-1 text-sm">{errors.fullName}</p>}
                    </div>

                    {/* Address */}
                    <div>
                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Full Address"
                            rows="4"
                            className="w-full p-2.5 rounded bg-gray-700 text-white placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        />
                        {errors.address && <p className="text-red-400 mt-1 text-sm">{errors.address}</p>}
                    </div>

                    {/* City */}
                    <div>
                        <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            placeholder="City"
                            className="w-full p-2.5 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        />
                        {errors.city && <p className="text-red-400 mt-1 text-sm">{errors.city}</p>}
                    </div>

                    {/* Zip Code */}
                    <div>
                        <input
                            type="text"
                            name="zip"
                            value={formData.zip}
                            onChange={handleChange}
                            placeholder="Zip Code"
                            className="w-full p-2.5 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        />
                        {errors.zip && <p className="text-red-400 mt-1 text-sm">{errors.zip}</p>}
                    </div>

                    {/* Phone */}
                    <div>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone Number"
                            className="w-full p-2.5 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#eba414]"
                        />
                        {errors.phone && <p className="text-red-400 mt-1 text-sm">{errors.phone}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-[#85ad20] hover:bg-[#85ad20] transition duration-200 py-3 rounded font-bold text-white text-lg"
                    >
                        🛍️ Place Order
                    </button>
                </form>

                {/* Order Summary */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-2xl font-semibold mb-4">Order Summary</h3>

                    <div className="space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-[#eba414]">
                                        ₹{item.price} × {item.quantity}
                                    </p>
                                </div>
                                <p className="font-bold">₹{item.price * item.quantity}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 border-t border-gray-700 pt-4">
                        <p className="text-xl font-bold text-[#eba414]">Total: ₹{totalAmount}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
