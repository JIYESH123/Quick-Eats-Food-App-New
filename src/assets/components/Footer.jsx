import React from 'react';
import {
    Facebook,
    Instagram,
    Twitter,
    Mail,
    Phone
} from 'react-feather';

const Footer = () => {
    return (
        <footer className="bg-[#cc0001] text-white py-3">
            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Company Info */}
                <div className="text-center md:text-left">
                    <p className="text-sm font-semibold">
                        © {new Date().getFullYear()} Quick Eats. All rights reserved.
                    </p>
                </div>

                {/* Contact Info */}
                <div className="text-sm flex flex-col md:flex-row items-center gap-2 text-white/90">
                    <div className="flex items-center gap-1">
                        <Mail className="w-4 h-4" /> <span>support@quickeats.com</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Phone className="w-4 h-4" /> <span>+91 98765 43210</span>
                    </div>
                </div>

                {/* Social Media */}
                <div className="flex gap-4">
                    <a href="#" aria-label="Twitter" className="text-white hover:opacity-80 transition">
                        <Twitter className="w-5 h-5" />
                    </a>
                    <a href="#" aria-label="Facebook" className="text-white hover:opacity-80 transition">
                        <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" aria-label="Instagram" className="text-white hover:opacity-80 transition">
                        <Instagram className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
