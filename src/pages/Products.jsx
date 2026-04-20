import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ProductCard from "../components/ProductCard"

function Products() {
    const [products, setProducts] = useState()

    const { category } = useParams()


    useEffect(() => {
        axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
            .then(response => setProducts(response?.data?.meals))
            .catch(error => console.log(error))
    }, [])


    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-10">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-3xl font-bold text-white">
                        <span id="category">{category}</span> <i className="fa-solid fa-caret-right"></i> Products
                    </h1>
                </div>
            </main>
            {
                products &&
                <div className='container mx-auto my-12'>
                    <div className='grid grid-cols-4 gap-6'>
                        {
                            products.map(product => <ProductCard key={product.idMeal} {...product} />)
                        }
                    </div>
                </div>
            }
        </>
    )
}

export default Products