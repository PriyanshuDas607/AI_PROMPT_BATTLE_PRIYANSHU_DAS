import React from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BrowseCategory from './components/BrowseCategory'
import TodaysOffer from './components/TodaysOffer'
import MenuSection from './components/MenuSection'
import Footer from './components/Footer'

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Hero />
                <BrowseCategory />
                <TodaysOffer />
                <MenuSection />
            </main>
            <Footer />
        </div>
    )
}

export default App
