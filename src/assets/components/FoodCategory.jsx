import React from 'react'
import serving from './images/serving.png'
import './FoodCategory.css';
import { Link } from 'react-router';


function FoodCategory() {
    return (
        <section className="container mx-auto px-4 py-2 pb-0">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Left Image */}
                <div className="md:w-1/5 w-full flex justify-center md:justify-start">
                    <img
                        src={serving}
                        alt="Serving"
                        className="max-w-full h-auto"
                    />
                </div>

                {/* Right Content */}
                <div className="md:w-4/5 w-full">
                    {/* Title with underline */}
                    <div className="relative mb-5 md:text-left">
                        <h5 className="text-white text-2xl sm:text-3xl md:text-4xl font-semibold inline-block relative z-10 px-4 bg-black">
                            Choose <span className="text-white">&</span> Eat
                        </h5>
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#cc0001] to-transparent z-0" />
                    </div>

                    {/* Categories Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap2">
                        {/* Category Item */}
                        <a
                            href="/home/biriyani"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-100 transform transition-all duration-100 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiVKqKN0m0QppdWMgYBhIb9tbHbLVHfEVOfw&s"
                                alt="Biriyani"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">Biriyani</h6>
                        </a>

                        <a
                            href="/home/pizza"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-300 transform transition-all duration-300 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://b.zmtcdn.com/data/pictures/chains/1/2900231/ce0341e58cf96f163101b4dff77ed938.jpg?fit=around|960:500&crop=960:500;*,*"
                                alt="Pizza"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">Pizza</h6>
                        </a>

                        <a
                            href="/home/burger"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-300 transform transition-all duration-300 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTryy6drTiPFF0VHLS3QSCnUct8LgNYpJcrbQ&s"
                                alt="Burger"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">Burger</h6>
                        </a>

                        <a
                            href="/home/northIndian"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-400 transform transition-all duration-300 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvxFaw12OWt-y0eIkyzleqctbGUfU3QrY0ng&s"
                                alt="North Indian"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">North Indian</h6>
                        </a>

                        <a
                            href="/home/southIndian"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-500 transform transition-all duration-300 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/RX_THUMBNAIL/IMAGES/VENDOR/2024/11/14/8cae93ee-d059-4123-a29a-520e9b388de9_34330.jpg"
                                alt="South Indian"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">South Indian</h6>
                        </a>

                        <a
                            href="/home/chinese"
                            className="group block text-center transition-transform duration-300 transform hover:scale-105 hover:shadow-xl animate-fade-down animation-delay-600 transform transition-all duration-300 hover:scale-105 hover:shadow-xl  imageWrapper"
                        >
                            <img
                                src="https://www.tastingtable.com/img/gallery/20-chinese-foods-you-need-to-try-at-least-once/chow-mein-1682450318.jpg"
                                alt="Chinese"
                                className="rounded-lg shadow-lg w-full h-32 object-cover categoryImg"
                            />
                            <h6 className="text-white mt-3 text-lg font-semibold">Chinese</h6>
                        </a>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default FoodCategory
