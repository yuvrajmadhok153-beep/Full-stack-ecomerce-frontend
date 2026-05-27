import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopcontext.jsx'
import Productitem from './productitem.jsx'
import Title from './title.jsx'


const bestseller = () => {
    const { products } = useContext(ShopContext)
    const [bestSeller, setbestSeller] = useState([])

    useEffect(() => {
        const bestproduct = products.filter((item) => (item.bestSeller))
        setbestSeller(bestproduct.slice(0, 5))
    },[products])
    return (
        <div className='my-10'>

            <div className='text-center text-3xl py-8'>
                <Title
                    text1={'BEST'}
                    text2={'SELLERS'}
                />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>
                    Discover our best-selling clothing collection crafted for comfort, style, and everyday fashion.

                </p>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    bestSeller.map((item, index) => {
                        return <Productitem
                            key={index}
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    })
                }
            </div>

        </div>
    )
}

export default bestseller
