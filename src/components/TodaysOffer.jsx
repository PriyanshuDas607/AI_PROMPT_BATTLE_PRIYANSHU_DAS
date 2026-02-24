import React from 'react';
import { motion } from 'framer-motion';
import { Tag } from 'lucide-react';
import './TodaysOffer.css';

const offers = [
    {
        id: 1,
        title: "Weekend Combo",
        discount: "30% OFF",
        desc: "Burger + Medium Fries + Coke",
        image: "https://images.unsplash.com/photo-1594212848135-26019a4fa147?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bgColor: "#ea580c"
    },
    {
        id: 2,
        title: "Family Pizza Meal",
        discount: "Free Dessert",
        desc: "On orders above $30",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        bgColor: "#eab308"
    }
];

const TodaysOffer = () => {
    return (
        <section id="offers" className="offers-section">
            <div className="container">
                <motion.div
                    className="offers-header"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="offers-title-wrapper">
                        <Tag size={32} color="var(--accent)" />
                        <h2>Today's <span className="text-accent">Special Offers</span></h2>
                    </div>
                </motion.div>

                <div className="offers-grid">
                    {offers.map((offer, index) => (
                        <motion.div
                            key={offer.id}
                            className="offer-card"
                            style={{ '--offer-bg': offer.bgColor }}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="offer-content">
                                <span className="offer-badge">{offer.discount}</span>
                                <h3 className="offer-title">{offer.title}</h3>
                                <p className="offer-desc">{offer.desc}</p>
                                <button className="btn btn-outline offer-btn">Claim Now</button>
                            </div>
                            <div className="offer-image-container">
                                <img src={offer.image} alt={offer.title} className="offer-image" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TodaysOffer;
