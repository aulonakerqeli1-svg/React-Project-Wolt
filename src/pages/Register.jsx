import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isEmail, matchPasswords } from "../helpers/validators"
import { useLocalStorage } from '@uidotdev/usehooks'


function Register() {
    const [users, setUsers] = useLocalStorage('users', [])
    const [loggedin, setLoggedin] = useLocalStorage("loggedin", null)

    const navigate = useNavigate()

    useEffect(() => {
        if (loggedin) navigate('/dashboard')
    }, [])

    const handleRegister = event => {
        event.preventDefault()

        const data = event.target.elements

        if (!isEmail(data.email.value)) {
            alert(`Email address is not valid!`)
            return;
        }

        if (!matchPasswords(data.password.value, data.passwordConfirmation.value)) {
            alert(`Passwords does not match!`)
            return;
        }

        const user = {
            fullname: data.fullname.value,
            email: data.email.value,
            password: data.password.value,
        }

        if (users.length > 0) {
            if (users.filter(item => item.email === user.email).length > 0) {
                alert(`User with ${user.email} already exists!`)
                return;
            } else {
                setUsers([...users, user])
            }
        } else {
            setUsers([user])
        }

        alert(`User ${user.email} registred successfully`)
        navigate('/login')
    }

    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-12">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-4xl font-bold text-white">
                        Register
                    </h1>
                </div>
            </main>

            <section className="py-20">
                <div className="container mx-auto">
                    <form method="POST" onSubmit={handleRegister}>
                        <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
                            <div>
                                <label className="text-gray-700 dark:text-gray-200" htmlFor="fullname">Fullname</label>
                                <input id="fullname" type="text" name="fullname" required className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                            </div>

                            <div>
                                <label className="text-gray-700 dark:text-gray-200" htmlFor="emailAddress">Email Address</label>
                                <input id="emailAddress" type="text" name="email" required className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                            </div>

                            <div>
                                <label className="text-gray-700 dark:text-gray-200" htmlFor="password">Password</label>
                                <input id="password" type="password" name="password" required className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                            </div>

                            <div>
                                <label className="text-gray-700 dark:text-gray-200" htmlFor="passwordConfirmation">Password Confirmation</label>
                                <input id="passwordConfirmation" type="password" required name="passwordConfirmation" className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                            </div>
                        </div>

                        <div className="flex justify-end items-center mt-6 gap-6">
                            <button type="submit" className="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600">Register</button>
                            <Link to="/login" className="text-blue-500 underline">Already registered?</Link>
                        </div>
                    </form>
                </div>
            </section>
        </>
    )
}

export default Register