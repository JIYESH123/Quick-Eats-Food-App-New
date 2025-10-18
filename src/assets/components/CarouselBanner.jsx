
import React from 'react';
import { Carousel } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './CarouselBanner.css';
import carouselData from './carouselData.json';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../Features/Cart/cartSlice';

function CarouselBanner() {
    const dispatch = useDispatch();

    return (
        <div>
            <Carousel controls={true} indicators={true} interval={5000}>
                {carouselData.map((item) => {
                    const firstWord = item.title.highlight;
                    const restWords = item.title.main;

                    return (
                        <Carousel.Item key={item.id}>
                            <div className="container py-1">
                                <div className="row align-items-center">

                                    {/* TEXT block: shows first on mobile, left on desktop */}
                                    <div className="col-12 col-md-8 order-2 order-md-1 mt-4 mt-md-0 text-center text-md-start">
                                        <h1 className="display-5 fw-bold">
                                            <span style={{ color: '#85ad20' }}>{firstWord}</span>{' '}
                                            <span style={{ color: '#eba414' }}>{restWords}</span>
                                        </h1>
                                        <p className="my-3 text-white">{item.description}</p>

                                        {/* BUTTONS */}
                                        <div className="d-flex justify-content-center justify-content-md-start gap-3">
                                            <button
                                                onClick={() =>
                                                    dispatch(
                                                        addToCart({
                                                            ...item,
                                                            price: parseFloat(item.price) || 0,
                                                            quantity: item.quantity || 1,
                                                        })
                                                    )
                                                }
                                                className="bg-[#85ad20] py-2 px-4 text-white border-0"
                                            >
                                                Add to Cart
                                            </button>

                                            <Link to="/menu">
                                                <button className="bg-[#eba414] text-white py-2 px-4 border-0">
                                                    Go to Menu
                                                </button>
                                            </Link>
                                        </div>
                                    </div>

                                    {/* IMAGE block: shows second on mobile, right on desktop */}
                                    <div className="col-12 col-md-4 order-1 order-md-2 text-center">
                                        <img
                                            className="img-fluid d-block mx-auto carousel-img"
                                            src={item.image}
                                            alt={`${firstWord} ${restWords}`}
                                        />
                                    </div>
                                </div>
                            </div>
                        </Carousel.Item>
                    );
                })}
            </Carousel>
        </div>
    );
}

export default CarouselBanner;
