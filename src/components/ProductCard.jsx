import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ idMeal, strMeal, strMealThumb }) {
    return (
        <div className="border border-gray-200 p-6 rounded-md shadow-md space-y-6">
            <img src={strMealThumb} alt={strMeal} />
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{strMeal}</h2>
                <Link to={`/product/${idMeal}`} className="px-4 py-1 font-medium tracking-wide text-blue-500 capitalize transition-colors duration-300 transform border border-blue-400 rounded-lg hover:cursor-pointer hover:bg-gray-100">
                    <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>
        </div>
    )
}

export default ProductCard