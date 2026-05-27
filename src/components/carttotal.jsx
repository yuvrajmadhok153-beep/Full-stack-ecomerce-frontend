import React, { useContext } from 'react'
import { ShopContext } from '../context/shopcontext'
import Title from './title.jsx'


const carttotal = () => {

    const { currency, delivery_fee, getCartCount } = useContext(ShopContext)
    return (
        <div className='w-full '>
            <div className='text-2xl'>
                <Title text1={'CART'} text2={'TOTALS'} />
            </div>

            <div className='flex flex-col gap-2 text-sm'>
                <div className='flex justify-between'>
                    <p>Subtotal</p>
                    <p>{currency} {getCartCount()}.00</p>
                </div>
                <hr />
                <div className='flex justify-between'>
                    <p>Shipping Fee</p>
                    <p>{currency} {delivery_fee}.00</p>
                </div>
                <hr />
                <div className='flex justify-between'>
                    <b>Total</b>
                    <b>{currency} {getCartCount() === 0 ? 0 : getCartCount() + delivery_fee}.00</b>
                </div>
            </div>
        </div>
    )
}

export default carttotal
