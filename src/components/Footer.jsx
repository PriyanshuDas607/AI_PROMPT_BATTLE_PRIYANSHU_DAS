import React from 'react';
import { UtensilsCrossed, Facebook, Twitter, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer bg-card">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a href="#" className="logo">
                            <UtensilsCrossed className="logo-icon" size={28} />
                            <span>Quickbites</span>
                        </a>
                        <p className="footer-desc">
                            Your favorite fast food destination. We serve fresh, hot, and delicious meals right to your doorstep, anytime you want.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><Facebook size={20} /></a>
                            <a href="#" className="social-icon"><Twitter size={20} /></a>
                            <a href="#" className="social-icon"><Instagram size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#offers">Offers</a></li>
                            <li><a href="#about">About Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Categories</h4>
                        <ul>
                            <li><a href="#">Burgers</a></li>
                            <li><a href="#">Pizzas</a></li>
                            <li><a href="#">Cakes</a></li>
                            <li><a href="#">Beverages</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Contact Us</h4>
                        <ul>
                            <li>
                                <MapPin size={18} className="text-primary" />
                                <span>123 Food Street, NY 10001</span>
                            </li>
                            <li>
                                <Phone size={18} className="text-primary" />
                                <span>+1 234 567 8900</span>
                            </li>
                            <li>
                                <Mail size={18} className="text-primary" />
                                <span>support@quickbites.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Quickbites by Priyanshu Das. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
