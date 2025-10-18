import React from 'react';
import { Target, Eye, Users, ThumbsUp, Clock } from 'react-feather';

const AboutUs = () => {
    return (
        <div className="bg-black text-white font-sans">

            {/* Hero Section */}
            <section className="py-20 relative">
                <img
                    src="https://just-eat-prod-sg-res.cloudinary.com/image/upload/c_fill,f_auto,q_auto,w_1200,h_630,d_au:cuisines:chinese-1.jpg/v1/au/restaurants/11062941.jpg"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#85ad20]!">About <span className=" text-[#eba414]">Quick Eats</span></h1>
                    <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                        Delivering delicious meals with speed, care, and convenience — Quick Eats is the go-to platform for modern food delivery.
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">
                <div className="bg-[#111] p-8 rounded-lg  hover:shadow-md transition">

                    <div className="flex items-center mb-3">
                        <Target className="text-white w-6 h-6" />
                        <h3 className="text-xl font-semibold ml-3">Our Mission</h3>
                    </div>
                    <p className="text-gray-400">
                        To simplify food delivery with reliable, fast, and quality meals that meet your cravings—anytime, anywhere.
                    </p>
                </div>

                <div className="bg-[#111] p-8 rounded-lg  hover:shadow-md transition">

                    <div className="flex items-center mb-3">
                        <Eye className="text-white w-6 h-6" />
                        <h3 className="text-xl font-semibold ml-3">Our Vision</h3>
                    </div>
                    <p className="text-gray-400">
                        To be the most trusted and innovative food delivery platform — bridging customers and local kitchens across the region.
                    </p>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-[#0d0d0d] py-10 ">
                <div className="max-w-6xl mx-auto px-6">
                    <p className="text-2xl  text-center mb-25 ">Core Values</p>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Users className="w-6 h-6 text-red-500" />,
                                title: 'Community First',
                                desc: 'We empower local kitchens and connect them to wider audiences.'

                            },
                            {
                                icon: <Clock className="w-6 h-6 text-red-500" />,
                                title: 'Punctuality',
                                desc: 'Speed and accuracy are non-negotiable. We deliver on time, every time.'
                            },
                            {
                                icon: <ThumbsUp className="w-6 h-6 text-red-500" />,
                                title: 'Customer Focus',
                                desc: 'Every dish, every delivery, every improvement — it’s all about you.'
                            },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-[#111] p-6 rounded-lg hover:shadow-lg transition">

                                <div className="flex items-center mb-3">
                                    <div className=" p-3 ">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-semibold">{item.title}</h3>
                                </div>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-10">
                <div className="max-w-4xl mx-auto px-6 text-center">

                    <p className="text-2xl  mb-6">Our Story</p>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        Quick Eats started with one mission: to remove the friction between hunger and satisfaction. We began in a small city with a big idea — today, we’re powering thousands of deliveries every day, helping local kitchens thrive, and ensuring our customers always eat happy.
                    </p>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#111] py-10 text-center ">
                <p className="text-2xl  mb-4">Be Part of Our Journey</p>
                <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
                    Whether you're a food lover, a local kitchen, or a delivery pro — there's a place for you at Quick Eats.
                </p>
                <a
                    href="/home/contact"
                    className="bg-[#85ad20] text-white py-2 px-4 ml-2 mt-2"
                >
                    Get in Touch
                </a>
            </section>

        </div>
    );
};

export default AboutUs;
