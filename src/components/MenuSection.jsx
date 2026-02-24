import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag } from 'lucide-react';
import './MenuSection.css';

const menuData = [
    { id: 1, name: "Classic Cheeseburger", price: 8.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&w=400&q=80", type: "non-veg", category: "burger" },
    { id: 2, name: "Veggie Supreme Pizza", price: 14.99, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&w=400&q=80", type: "veg", category: "pizza" },
    { id: 3, name: "Spicy Chicken Wings", price: 10.50, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&w=400&q=80", type: "non-veg", category: "chicken" },
    { id: 4, name: "Fresh Orange Juice", price: 4.50, image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?ixlib=rb-4.0.3&w=400&q=80", type: "veg", category: "juices" },
    { id: 5, name: "Double Beef Burger", price: 12.99, image: "https://images.unsplash.com/photo-1586816001966-79b736744398?ixlib=rb-4.0.3&w=400&q=80", type: "non-veg", category: "burger" },
    { id: 6, name: "Chocolate Fudge Cake", price: 6.99, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&w=400&q=80", type: "veg", category: "cake" },
    { id: 7, name: "Pepperoni Feast Pizza", price: 16.99, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&w=400&q=80", type: "non-veg", category: "pizza" },
    { id: 8, name: "Vegan Bean Burger", price: 9.99, image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?ixlib=rb-4.0.3&w=400&q=80", type: "veg", category: "burger" },
];

const filters = [
    { label: 'All', value: 'all' },
    { label: 'Veg', value: 'veg' },
    { label: 'Non-Veg', value: 'non-veg' },
];

const MenuSection = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMenu = menuData.filter(item => {
        const matchesFilter = activeFilter === 'all' || item.type === activeFilter;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <section id="menu" className="menu-section bg-card">
            <div className="container">
                <div className="menu-header">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="menu-title-area"
                    >
                        <h2>Our <span className="text-primary">Menu</span></h2>
                        <p className="section-subtitle">Discover our wide variety of fast food options carefully prepared for you.</p>
                    </motion.div>

                    <motion.div
                        className="menu-controls"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="search-bar">
                            <Search size={20} className="search-icon" />
                            <input
                                type="text"
                                placeholder="Search food..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-chips">
                            {filters.map(filter => (
                                <button
                                    key={filter.value}
                                    className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(filter.value)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <motion.div layout className="menu-grid">
                    <AnimatePresence>
                        {filteredMenu.map(item => (
                            <motion.div
                                layout
                                key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="menu-card"
                                whileHover={{ y: -8 }}
                            >
                                <div className="menu-card-img">
                                    <span className={`type-badge ${item.type}`}>
                                        {item.type === 'veg' ? '🌱 Veg' : '🍗 Non-Veg'}
                                    </span>
                                    <img src={item.image} alt={item.name} />
                                </div>
                                <div className="menu-card-content">
                                    <div className="menu-card-header">
                                        <h4>{item.name}</h4>
                                    </div>
                                    <div className="menu-card-footer">
                                        <span className="price">${item.price.toFixed(2)}</span>
                                        <button className="btn btn-primary buy-btn">
                                            <ShoppingBag size={18} /> Add
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {filteredMenu.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="no-results"
                        >
                            <p>No food items found matching your search. Try a different term!</p>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </section>
    );
};

export default MenuSection;
