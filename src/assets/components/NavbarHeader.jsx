import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    HomeIcon as HomeSolid,
    InformationCircleIcon as InfoSolid,
    PhoneIcon as PhoneSolid,
    UserIcon as UserSolid,
    ShoppingCartIcon as CartSolid,
    Bars3Icon,
    XMarkIcon,
    SunIcon,
    MoonIcon,
    MagnifyingGlassIcon,
    Squares2X2Icon as MenuGridSolid,
    ShieldCheckIcon
} from '@heroicons/react/24/solid';
import { IconMoonStars, IconBrightnessUp } from '@tabler/icons-react';
import logoImage from './images/logo-icon.png';
import logo from './images/logo.png';
import { useDispatch } from 'react-redux';
import { setSearchQuery, clearSearchQuery } from '../../Features/Search/searchSlice';

import '../../App.css'


const NavbarHeader = () => {

    const dispatch = useDispatch();
    const searchQuery = useSelector((state) => state.search.query);

    const handleSearch = (e) => {
        dispatch(setSearchQuery(e.target.value));
    };
    const handleClear = () => {
        dispatch(clearSearchQuery());
    };

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);

    const cartCount = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.quantity, 0)
    );

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            setIsDark(savedTheme === 'dark');
        } else {
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setIsDark(prefersDark);
        }
    }, []);

    // When isDark changes, update <body> class and save preference
    useEffect(() => {
        if (isDark) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(prev => !prev);
    };

    return (
        <nav className="bg-[#cc0001] text-white shadow-lg py-2">
            <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo Section */}
                    <div className="flex items-center space-x-3">
                        <Link to="/">
                            <img src={logoImage} alt="Logo Icon" className="h-17 w-auto" />
                        </Link>
                        <Link to="/">
                            <img src={logo} alt="Main Logo" className="h-8 w-auto" />
                        </Link>
                    </div>

                    {/* Search Bar (center - desktop only) */}
                    <div className="hidden md:flex flex-1 mx-30">
                        <div className="w-full relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={handleSearch}
                                placeholder="Search..."
                                className="w-full pl-10 pr-3 py-1.5 rounded-full bg-gray-100 text-black placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />{searchQuery && (
                                <button
                                    onClick={handleClear}
                                    className="absolute right-2 top-2 text-sm text-gray-500 hover:text-black"
                                >
                                    ✕
                                </button>
                            )}
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-500 absolute left-3 top-2" />
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">

                        {/* Home */}
                        <Link to="" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <HomeSolid className="h-5 w-5" />
                            <span className="hidden lg:block">Home</span>
                        </Link>

                        {/* Menu */}
                        <Link to="menu" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <MenuGridSolid className="h-5 w-5" />
                            <span className="hidden lg:block">Menu</span>
                        </Link>

                        {/* About */}
                        <Link to="about" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <InfoSolid className="h-5 w-5" />
                            <span className="hidden lg:block">About</span>
                        </Link>

                        {/* Contact */}
                        <Link to="contact" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <PhoneSolid className="h-5 w-5" />
                            <span className="hidden lg:block">Contact</span>
                        </Link>

                        {/* Login */}
                        <Link to="/home/profile" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <UserSolid className="h-5 w-5" />
                            <span className="hidden lg:block">Profile</span>
                        </Link>

                        {/* Admin */}
                        <Link to="admin" className="flex flex-col items-center text-sm text-white no-underline hover:text-yellow-300">
                            <ShieldCheckIcon className="h-5 w-5" />
                            <span className="hidden lg:block">Admin</span>
                        </Link>

                        {/* Theme Toggle */}
                        <button onClick={toggleTheme} className="hover:text-yellow-300 pr-5">

                            {isDark ? <IconBrightnessUp className="h-6 w-6" /> : <IconMoonStars className="h-6 w-6" />}
                        </button>

                        {/* Cart Icon Only */}
                        <Link to="cart" className="relative hover:text-yellow-300">
                            <CartSolid className="h-6 w-6 text-white" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-solid border-white font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="md:hidden">
                        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                            {mobileMenuOpen ? (
                                <XMarkIcon className="h-6 w-6" />
                            ) : (
                                <Bars3Icon className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden px-4 pb-4 bg-[#cc0001] dark:bg-gray-900 space-y-3 mt-4">
                    <div className="flex items-center space-x-2">
                        <MagnifyingGlassIcon className="h-5 w-5 text-white" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-3 py-1.5 rounded bg-gray-100 text-black text-sm placeholder-gray-500 focus:outline-none"
                        />
                    </div>

                    <Link to="/" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <HomeSolid className="h-5 w-5" />
                        Home
                    </Link>

                    <Link to="/menu" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <MenuGridSolid className="h-5 w-5" />
                        Main Menu
                    </Link>

                    <Link to="/about" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <InfoSolid className="h-5 w-5" />
                        About Us
                    </Link>

                    <Link to="/contact" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <PhoneSolid className="h-5 w-5" />
                        Contact Us
                    </Link>

                    <Link to="/login" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <UserSolid className="h-5 w-5" />
                        Login
                    </Link>

                    <Link to="/admin" className="block py-2 hover:text-yellow-300 flex items-center gap-2 text-white no-underline">
                        <ShieldCheckIcon className="h-5 w-5" />
                        Admin
                    </Link>

                    {/* Theme Toggle Button */}
                    <button
                        onClick={toggleTheme}
                        className="flex items-center gap-2 py-2 hover:text-yellow-300 text-white"
                    >
                        {isDark ? <IconBrightnessUp size={20} /> : <IconMoonStars size={20} />}
                        Toggle Theme
                    </button>

                    {/* Cart Icon */}
                    <Link to="/cart" className="relative flex items-center gap-2 py-2 hover:text-yellow-300 text-white no-underline">
                        <CartSolid className="h-6 w-6" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>
            )}
        </nav>
    );
};

export default NavbarHeader;
