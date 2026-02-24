import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: 'easeOut' },
        },
    };

    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="hero-badge">
                        <Star size={16} fill="var(--accent)" color="var(--accent)" />
                        <span>#1 Fast Food Choice</span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="hero-title">
                        Hungry? We've got you <br />
                        <span className="text-primary">covered</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="hero-subtitle">
                        Experience the fastest delivery and the most delicious fast food right at your doorsteps. Fresh, hot, and irresistible.
                    </motion.p>

                    <motion.div variants={itemVariants} className="hero-actions">
                        <button className="btn btn-primary btn-lg">
                            Order Now <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-outline btn-lg">
                            Explore Menu
                        </button>
                    </motion.div>

                    <motion.div variants={itemVariants} className="stats-container">
                        <div className="stat-item">
                            <h4>10k+</h4>
                            <p>Happy Customers</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h4>30 min</h4>
                            <p>Fast Delivery</p>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <h4>4.9/5</h4>
                            <p>User Ratings</p>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-image-wrapper"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <div className="blob-shape"></div>
                    <motion.img
                        src="https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                        alt="Delicious Burger"
                        className="hero-image"
                        animate={{ y: [0, -15, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    />

                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
