import React from 'react'
import { assets } from '../assets/assets'

const footer = () => {
    return (
        <div>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-4 text-sm'>
                <div>
                    <img
                        src={assets.logo}
                        alt="logo"
                        className='mb-5 w-32'
                    />
                    <p className='w-full md:w-2/3 text-gray-600'>Fashion that fits your lifestyle. Stylish, comfortable, high-quality clothing for every occasion.
</p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-1 text-gray-600 capitalize'>
                        <li>home</li>
                        <li>about us</li>
                        <li>delivery</li>
                        <li>privacy policy</li>
                    </ul>

                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-1 text-gray-600 capitalize'>
                        <li>+1-222-456-7890</li>
                        <li>contact@foreveryyou.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr></hr>
                <p className='py-5 text-center capitalize'>copyright 2026@ forever.com - all right reserved.</p>
            </div>
        </div>
    )
}

export default footer
