import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './BrowseCategory.css';

const categories = [
    { id: 1, name: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', items: '24 Items' },
    { id: 2, name: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', items: '18 Items' },
    { id: 3, name: 'Cake', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', items: '12 Items' },
    { id: 4, name: 'Juices', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', items: '30 Items' },
];

const BrowseCategory = () => {
    return (
        <section className="category-section bg-card">
            <div className="container">
                <div className="section-header">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2>Browse Our <span className="text-primary">Categories</span></h2>
                        <p className="section-subtitle">Explore our wide variety of delicious fast food options to satisfy your cravings.</p>
                    </motion.div>
                </div>

                <div className="category-grid">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            className="category-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className="category-img-wrapper">
                                <img src={category.image} alt={category.name} className="category-img" />
                                <div className="category-overlay"></div>
                            </div>
                            <div className="category-content">
                                <h3>{category.name}</h3>
                                <p>{category.items}</p>
                                <button className="category-action">
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BrowseCategory;
