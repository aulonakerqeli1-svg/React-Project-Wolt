import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { embedVideo } from '../helpers/youtube'
import { useLocalStorage } from '@uidotdev/usehooks'

function Product() {
    const [qty, setQty] = useState(1)
    const [product, setProduct] = useState()

    const [cart, setCart] = useLocalStorage('cart', [])

    const { id } = useParams()

    useEffect(() => {
        axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
            .then(response => setProduct(response?.data?.meals[0]))
            .catch(error => console.log(error))
    }, [])

    const handleAddToCart = event => {
        event.preventDefault()

        const data = event.target.elements

        if (cart.length > 0) {
            if (cart.filter(item => item.idMeal == product.idMeal).length > 0) {
                setCart([...cart.map(item => {
                    return (item.idMeal == product.idMeal) ? { ...item, qty: item.qty + qty } : item
                })])
            } else {
                setCart([...cart, { ...product, qty }])
            }
        } else {
            setCart([{ ...product, qty }])
        }


        setQty(1)
        alert(`${product.strMeal} was added to cart`)
    }

    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-10">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-3xl font-bold text-white">
                        Products <i className="fa-solid fa-caret-right"></i> {product && <span id="product_label">{product.strMeal}</span>}
                    </h1>
                </div>
            </main>

            {
                product &&
                <section className="py-20">
                    <div className="container mx-auto">
                        <div className="grid grid-cols-3 gap-20">
                            <div className="flex flex-col">

                                <div id="video">
                                    <iframe width="100%" height="350" src={embedVideo(product.strYoutube)} title={`YouTube Vide - ${product.strMeal}`} frameBorder="0" allowFullScreen=""></iframe>
                                </div>
                            </div>
                            <div className="col-span-2">
                                <p id="instructions">{product.strInstructions}</p>
                                <table className="table w-1/2 my-12">
                                    <tbody>
                                        <tr>
                                            <td className="border border-gray-200 px-4 py-2">Category</td>
                                            <td className="border border-gray-200 px-4 py-2">{product.strCategory}</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-200 px-4 py-2">Area</td>
                                            <td className="border border-gray-200 px-4 py-2">{product.strArea}</td>
                                        </tr>
                                        <tr>
                                            <td className="border border-gray-200 px-4 py-2">Tags</td>
                                            <td className="border border-gray-200 px-4 py-2">
                                                {
                                                    product.strTags === null ? "N/D" : <div className="flex gap-3" id="tags">
                                                        {product.strTags.split(",").map(tag => <span key={tag} className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 inset-ring inset-ring-gray-500/10">{tag}</span>)}
                                                    </div>
                                                }
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>

                                <form method="POST" onSubmit={handleAddToCart} className="w-1/2">
                                    <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                                        <input type="number" name="qty" value={qty} min="1" max="10" className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" fdprocessedid="was9xh" onChange={event => setQty(parseInt(event.target.value))} />
                                        <button type="submit" className="px-5 py-2 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600 hover:cursor-pointer">Add to cart</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            }
        </>
    )
}

export default Product