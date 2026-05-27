// import React, { useContext, useEffect,useState } from 'react'
// // import { useLocation } from 'react-router-dom'
// import { ShopContext } from '../context/shopcontext'
// import { assets } from '../assets/assets'


// const searchbar = () => {

//     const { search, setsearch, showSearch, setshowSearch } = useContext(ShopContext)
//     const [visible, setvisible] = useState(false)
//     // const location = useLocation()

//     // useEffect(() => {
//     //     if (location.pathname.includes('collection') && showSearch) {
//     //             setvisible(true)
//     //     }else{
//     //         setvisible(false)
//     //     }
//     // }, [location])

//     return showSearch && visible ? (
//         <div className='border-t border-b bg-gray-50 text-center'>
//             <div className='inline-flex items-center justi border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2 '>
//                 <input
//                     value={search}
//                     onChange={(e) => setsearch(e.target.value)}
//                     className='flex-1 outline-none bg-inherit text-sm'
//                     type='text'
//                     placeholder='search'
//                 />
//                 <img src={assets.search_icon}
//                     alt="searchicon"
//                     className='w-4'
//                 />
//             </div>
//             <img
//                 onClick={() => setshowSearch(false)}
//                 className='inline w-3 cursor-pointer'
//                 src={assets.cross_icon} />
//         </div>
//     ) : null
// }

// export default searchbar

import React, { useContext, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ShopContext } from '../context/shopcontext'
import { assets } from '../assets/assets'

const Searchbar = () => {

    const { search, setsearch, showSearch, setshowSearch } = useContext(ShopContext)

    const [visible, setvisible] = useState(false)

    const location = useLocation()

    useEffect(() => {

        if (location.pathname.includes('/collection') ) {
            setvisible(true)
        } else {
            setvisible(false)
        }

    }, [location, showSearch])

    return showSearch && visible ? (
        <div className='border-t border-b bg-gray-50 text-center'>

            <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:w-1/2'>

                <input
                    value={search}
                    onChange={(e) => setsearch(e.target.value)}
                    className='flex-1 outline-none bg-inherit text-sm'
                    type='text'
                    placeholder='Search'
                />

                <img
                    src={assets.search_icon}
                    alt="searchicon"
                    className='w-4'
                />

            </div>

            <img
                onClick={() => setshowSearch(false)}
                className='inline w-3 cursor-pointer'
                src={assets.cross_icon}
                alt="crossicon"
            />

        </div>
    ) : null
}

export default Searchbar