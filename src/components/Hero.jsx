import React from 'react'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-20">
            <div className="container mx-auto flex flex-col justify-center items-start gap-8">
                <h1 className="text-8xl font-bold text-blue-200">
                    Wolt Delivery
                </h1>
                <h2 className="text-5xl font-bold text-white mb-8">
                    Food, Groceries and more in 30 minutes.
                </h2>
                <Link to="/categories" className="px-10 py-2.5 font-medium tracking-wide text-gray-950 capitalize transition-colors duration-300 transform bg-white rounded-lg hover:bg-gray-200 focus:outline-none focus:ring hover:cursor-pointer focus:ring-gray-200 focus:ring-opacity-80">
                    Explore <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>
        </main>
    )
}

export default Hero