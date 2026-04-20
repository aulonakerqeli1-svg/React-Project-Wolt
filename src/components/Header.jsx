import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from "../assets/images/logo.png"
import { useLocalStorage } from '@uidotdev/usehooks'

function Header() {

    const [loggedin, setLoggedin] = useLocalStorage("loggedin", null)
    const [loggedinUser, setLoggedinUser] = useLocalStorage("user", null)
    const [cart, setCart] = useLocalStorage('cart', [])

    const navigate = useNavigate()

    const handleLogout = () => {
        setLoggedin(false)
        setLoggedinUser(null)

        navigate('/login')
    }

    return (
        <header>
            <nav className="relative bg-white shadow dark:bg-gray-800">
                <div className="container py-4 mx-auto md:flex md:justify-between md:items-center">
                    <div className="flex items-center justify-between">
                        <Link to="/">
                            <img src={logo} alt="Wolt logo" className="h-18" />
                        </Link>
                    </div>
                    <div className="absolute inset-x-0 z-20 w-full py-4 transition-all duration-300 ease-in-out bg-white dark:bg-gray-800 md:mt-0 md:p-0 md:top-0 md:relative md:bg-transparent md:w-auto md:opacity-100 md:translate-x-0 md:flex md:items-center">
                        <div className="flex flex-col md:flex-row">
                            <Link to="/" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Home</Link>
                            <Link to="/categories" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Categories</Link>
                            <Link to="/recipe" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Recipes</Link>
                            <Link to="/cart" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Cart ({cart.length})</Link>

                            {
                                !loggedin && <>
                                    <Link to="/register" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Register</Link>
                                    <Link to="/login" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Login</Link>
                                </>
                            }

                            {
                                loggedin === true && <>
                                    <Link to="/dashboard" className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Dashboard</Link>
                                    <button onClick={handleLogout} className="my-2 text-gray-700 transition-colors duration-300 transform dark:text-gray-200 hover:text-blue-500 dark:hover:text-blue-400 md:mx-4 md:my-0">Logout</button>
                                </>
                            }
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header