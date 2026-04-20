import React, { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import axios from 'axios'
import CategoryCard from "../components/CategoryCard"
import useApi from '../hooks/useApi'

function Categories() {
    // const [categories, setCategories] = useState()

    const response = useApi(`https://www.themealdb.com/api/json/v1/1/categories.php`)


    // nese perdorim useApi custom hook (qe krijuam ne hooks/useApi.js) atehere kodi ne vijim bie
    // useEffect(() => {
    //     axios.get(`https://www.themealdb.com/api/json/v1/1/categories.php`)
    //         .then(response => setCategories(response?.data?.categories))
    //         .catch(error => console.log(error))
    // }, [])

    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-10">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-5xl font-bold text-white">
                        Categories
                    </h1>
                </div>
            </main>

            {
                response?.categories &&
                <div className='container mx-auto py-12'>
                    <div className="grid grid-cols-4 gap-6">
                        {
                            response?.categories?.map(category => <CategoryCard key={category.idCategory} {...category} />)
                        }
                    </div>
                </div>
            }
        </>
    )
}

export default Categories