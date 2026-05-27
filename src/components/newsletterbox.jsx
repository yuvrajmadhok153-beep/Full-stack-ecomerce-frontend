import React from 'react'

const newsletterbox = () => {

    const onsubmithandler = (event) => {
        event.preventDefault()
    }
    return (
        <div className='text-center'>
            <p className='text-2xl font-medium text-gray-800 capitalize'>subscribe now & get 20% off</p>
            <p className='text-gray-400 mt-3 '>
                Subscribe now and get 20% off on your first order along with exclusive fashion updates and new arrivals.

            </p>

            <form
                className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'
                onSubmit={onsubmithandler}
            >
                <input
                    type="email"
                    placeholder='Enter your email'
                    className='w-full sm:flex-1 outline-none '
                />
                <button
                    type='submit'
                    className='bg-black text-white text-xs px-10 py-4'
                >SUBSCRIBE</button>
            </form>
        </div>
    )
}

export default newsletterbox
