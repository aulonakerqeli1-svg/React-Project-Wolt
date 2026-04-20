import { useLocalStorage } from '@uidotdev/usehooks'
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Cart() {
    const [orders, setOrders] = useLocalStorage("orders", [])
    const [loggedin, setLoggedin] = useLocalStorage("loggedin", null)
    const [loggedinUser, setLoggedinUser] = useLocalStorage("user", null)
    const [cart, setCart] = useLocalStorage('cart', [])

    const navigate = useNavigate()

    useEffect(() => {
        setCart([...cart.filter(item => Object.keys(item).length !== 0)])
    }, [cart])

    const handleMinus = event => {
        const id = event.target.getAttribute('item-id')

        setCart([...cart.map(item => {
            if (item.idMeal == id) {
                if (item.qty > 1) {
                    return { ...item, qty: item.qty - 1 }
                } else {
                    return {}
                }
            } else {
                return item
            }
        })])
    }

    const handlePlus = event => {
        const id = event.target.getAttribute('item-id')

        setCart([...cart.map(item => {
            return (item.idMeal == id) ? { ...item, qty: item.qty + 1 } : item
        })])
    }

    const handleDelete = event => {
        const id = event.target.getAttribute('item-id')

        if (confirm('Are you sure?')) {
            setCart([...cart.filter(item => item.idMeal != id)])
        }
    }

    const handleCheckout = event => {
        event.preventDefault()

        const data = event.target.elements

        const phone = data.phone.value
        const address = data.address.value

        const order = {
            items: cart,
            email: loggedinUser,
            phone,
            address
        }

        if (orders.length > 0) {
            setOrders([...orders, order])
        } else {
            setOrders([order])
        }

        setCart([])
        alert('Order was completed successfully')

        navigate('/dashboard')
    }

    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-10">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-3xl font-bold text-white">
                        Cart ({cart.length})
                    </h1>
                </div>
            </main>
            <div className='container my-12 mx-auto'>
                {
                    cart.length > 0 ? <>
                        <table className="w-full table" id="cart">
                            <tbody>
                                {
                                    cart.map(item => <tr key={item.idMeal}>
                                        <td className="border border-gray-300 px-6 py-2">{item.strMeal}</td>
                                        <td className="border border-gray-300 px-6 py-2">
                                            <div className="flex justify-center items-center gap-4">
                                                <button item-id={item.idMeal} onClick={handleMinus} className="text-underline text-blue-700 border rounded-md border-gray-200 w-6 hover:bg-gray-100 hover:cursor-pointer">
                                                    -
                                                </button>
                                                {item.qty}
                                                <button item-id={item.idMeal} onClick={handlePlus} className="text-underline text-blue-700 border rounded-md border-gray-200 w-6 hover:bg-gray-100 hover:cursor-pointer">
                                                    +
                                                </button>
                                                <button item-id={item.idMeal} onClick={handleDelete} className="text-underline text-red-400 border rounded-md border-gray-200 px-2 hover:bg-gray-100 hover:cursor-pointer">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                        <td className="border border-gray-300 px-6 py-2 text-right">{(item.idMeal / 1000).toFixed(2)} EUR</td>
                                        <td className="border border-gray-300 px-6 py-2 text-right">{(item.qty * (item.idMeal / 1000)).toFixed(2)} EUR</td>
                                    </tr>
                                    )
                                }
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td colSpan={3}></td>
                                    <td className="border border-gray-300 px-6 py-2 text-right font-bold">
                                        {
                                            cart.reduce((s, i) => s + (i.qty * (i.idMeal / 1000)), 0.00).toFixed(2)
                                        } EUR
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </> : `Cart is empty!`
                }
            </div>

            {
                (loggedin && cart.length > 0) &&
                <section className="py-20 bg-gray-100">
                    <div className="container mx-auto">
                        <form method="POST" onSubmit={handleCheckout}>
                            <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                                <div>
                                    <label className="text-gray-700 dark:text-gray-200" htmlFor="phone">Phone number</label>
                                    <input id="phone" type="text" name="phone" required className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                                </div>

                                <div>
                                    <label className="text-gray-700 dark:text-gray-200" htmlFor="address">Delivery address</label>
                                    <input id="address" type="text" name="address" required className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                                </div>
                            </div>

                            <div className="flex justify-end items-center mt-6 gap-6">
                                <button type="submit" className="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600">Checkout</button>
                            </div>
                        </form>
                    </div>
                </section>
            }
        </>
    )
}

export default Cart