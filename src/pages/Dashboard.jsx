import { useLocalStorage } from '@uidotdev/usehooks'
import React, { useEffect, useState } from 'react'

function Dashboard() {
    const [userOrders, setUserOrders] = useState()

    const [orders, setOrders] = useLocalStorage("orders", [])
    const [loggedinUser, setLoggedinUser] = useLocalStorage("user", null)

    useEffect(() => {
        setUserOrders(orders.filter(order => order.email == loggedinUser))
    }, [])


    return (
        <div className='container mx-auto my-12'>
            {
                (userOrders?.length > 0) ? <table className='table w-full'>
                    <thead>
                        <tr>
                            <th className='border border-gray-300 px-4 py-2 text-left'>Email</th>
                            <th className='border border-gray-300 px-4 py-2 text-left'>Phone</th>
                            <th className='border border-gray-300 px-4 py-2 text-left'>Address</th>
                            <th className='border border-gray-300 px-4 py-2 text-left'># items</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            userOrders.map((order, index) => <tr key={index}>
                                <td className='border border-gray-300 px-4 py-2'>{order.email}</td>
                                <td className='border border-gray-300 px-4 py-2'>{order.phone}</td>
                                <td className='border border-gray-300 px-4 py-2'>{order.address}</td>
                                <td className='border border-gray-300 px-4 py-2'>{order.items.length}</td>
                            </tr>)
                        }
                    </tbody>
                </table> : <p>0 Orders</p>
            }
        </div>
    )
}

export default Dashboard