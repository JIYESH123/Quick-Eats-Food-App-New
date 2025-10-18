import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { toast } from 'react-hot-toast';
import {
    FaUser, FaEnvelope, FaTag, FaCommentDots,
    FaPhone, FaMapMarkerAlt, FaClock, FaPhoneAlt, FaPaperPlane
} from 'react-icons/fa';

const schema = Yup.object().shape({
    name: Yup.string().required('Name is required').min(2),
    email: Yup.string().email('Invalid email').required('Email is required'),
    subject: Yup.string().required('Subject is required'),
    message: Yup.string().required('Message is required').min(10),
});

const ContactUs = () => {
    const {
        register,
        handleSubmit,
        reset,
        trigger,
        formState: { errors, isSubmitSuccessful },
    } = useForm({
        resolver: yupResolver(schema),
        mode: 'onChange',
    });

    const [showSuccess, setShowSuccess] = useState(false);

    useEffect(() => {
        if (isSubmitSuccessful) {
            setShowSuccess(true);
            toast.success('✅ Message sent successfully!');
            const timer = setTimeout(() => {
                setShowSuccess(false);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [isSubmitSuccessful]);

    const onSubmit = (data) => {
        console.log('Form submitted:', data);
        reset();
    };

    return (
        <div className="min-h-screen bg-black text-white py-12 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Left Panel - Get in Touch */}
                <div className="bg-white/5 backdrop-blur-lg  border-white/10 p-8 rounded-2xl shadow-lg">
                    <p className="text-2xl  text-white flex items-center gap-2">
                        <FaPhoneAlt className="text-[#85ad20]" />
                        Get in Touch
                    </p>

                    <div className="space-y-4 text-sm mt-5">
                        <div className="flex items-start gap-4">
                            <FaMapMarkerAlt className="text-[#eba414] mt-1" />
                            <div>
                                <h5 className="font-semibold text-gray-200 text-sm">Our Office</h5>
                                <p className="text-gray-300">opp. HLL Lifecare, Cherukara Gardens, Poojapura,<br /> Thiruvananthapuram,<br /> Kerala 695012, India</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <FaPhone className="text-[#eba414] mt-1" />
                            <div>
                                <h5 className="font-semibold text-gray-200 text-sm">Phone</h5>
                                <p className="text-gray-300">+91 98765 43210</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <FaEnvelope className="text-[#eba414] mt-1" />
                            <div>
                                <h5 className="font-semibold text-gray-200 text-sm">Email</h5>
                                <p className="text-gray-300">contact@quickeats.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <FaClock className="text-[#eba414] mt-1" />
                            <div>
                                <h5 className="font-semibold text-gray-200 text-sm">Office Hours</h5>
                                <p className="text-gray-300">
                                    Mon – Fri: 8:00 AM – 11:00 PM<br />
                                    Sat – Sun: 10:00 AM – 12:00 PM
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Contact Form */}
                <div className="bg-white/5 backdrop-blur-lg  border-white/10 p-8 rounded-2xl shadow-lg">
                    <p className="text-2xl mb-2 flex items-center justify-center pb-2 gap-2 text-white">
                        <FaPaperPlane className="text-[#85ad20]" />
                        Contact Us
                    </p>
                    <p className="text-sm text-gray-300 text-center mb-6">
                        Have questions or feedback? Fill out the form below and our team will reach out as soon as possible.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block mb-1 text-gray-300 text-sm">Name</label>
                            <div className="relative">
                                <FaUser className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="text"
                                    {...register('name')}
                                    onKeyUp={() => trigger('name')}
                                    placeholder="Your full name"
                                    className={`w-full pl-10 pr-4 py-2 rounded-md bg-white/10 text-white border ${errors.name ? 'border-red-500' : 'border-gray-600'
                                        } focus:outline-none focus:ring-2 focus:ring-[#85ad20] text-sm`}
                                />
                            </div>
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block mb-1 text-gray-300 text-sm">Email</label>
                            <div className="relative">
                                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="email"
                                    {...register('email')}
                                    onKeyUp={() => trigger('email')}
                                    placeholder="you@example.com"
                                    className={`w-full pl-10 pr-4 py-2 rounded-md bg-white/10 text-white border ${errors.email ? 'border-red-500' : 'border-gray-600'
                                        } focus:outline-none focus:ring-2 focus:ring-[#85ad20] text-sm`}
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="block mb-1 text-gray-300 text-sm">Subject</label>
                            <div className="relative">
                                <FaTag className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="text"
                                    {...register('subject')}
                                    onKeyUp={() => trigger('subject')}
                                    placeholder="Subject"
                                    className={`w-full pl-10 pr-4 py-2 rounded-md bg-white/10 text-white border ${errors.subject ? 'border-red-500' : 'border-gray-600'
                                        } focus:outline-none focus:ring-2 focus:ring-[#85ad20] text-sm`}
                                />
                            </div>
                            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block mb-1 text-gray-300 text-sm">Message</label>
                            <div className="relative">
                                <FaCommentDots className="absolute left-3 top-3 text-gray-400" />
                                <textarea
                                    rows="4"
                                    {...register('message')}
                                    onKeyUp={() => trigger('message')}
                                    placeholder="Write your message..."
                                    className={`w-full pl-10 pr-4 py-2 rounded-md bg-white/10 text-white border ${errors.message ? 'border-red-500' : 'border-gray-600'
                                        } focus:outline-none focus:ring-2 focus:ring-[#85ad20] resize-none text-sm`}
                                />
                            </div>
                            {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-[#85ad20] hover:bg-[#85ad22] transition-colors text-white py-3 rounded-md font-semibold text-sm"
                        >
                            Send Message
                        </button>

                        {/* Inline Success Message */}
                        {showSuccess && (
                            <p className="text-green-400 text-center mt-4 font-medium text-sm">
                                ✅ Thanks! We'll get back to you soon.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
