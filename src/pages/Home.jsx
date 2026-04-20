import React, { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import axios from 'axios'
import CategoryCard from "../components/CategoryCard"

function Home() {
    const [categories, setCategories] = useState()

    useEffect(() => {
        axios.get(`https://www.themealdb.com/api/json/v1/1/categories.php`)
            .then(response => setCategories(response?.data?.categories))
            .catch(error => console.log(error))
    }, [])

    return (
        <>
            <Hero />
            {
                categories &&
                <div className='container mx-auto py-12'>
                    <div className="grid grid-cols-4 gap-6">
                        {
                            categories.map(category => <CategoryCard key={category.idCategory} {...category} />)
                        }
                    </div>
                </div>
            }
        </>
    )
}

export default Home