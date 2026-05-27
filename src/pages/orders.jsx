// import React, { useContext, useEffect } from 'react'
// import { ShopContext } from '../context/shopcontext'
// import Title from '../components/title.jsx'
// import { useState } from 'react'
// import axios from 'axios'


// const orders = () => {

//   const { currency, token } = useContext(ShopContext)

//   const [orderData, setorderData] = useState([])

//   const loadOrderData = async () => {
//     try {
//       if (!token) {
//         return null;
//       }

//       const response = await axios.post("http://localhost:3000/api/order/userorders", {}, { headers: { token } })
//      if(response.data.success){
//       let allOrderItem=[]
//       response.data.order.map((order)=>{
//           order.items.map((item)=>{
//               item['status']=order.status
//               item['payment']=order.payment
//               item['paymentMethod']=order.paymentMethod
//               item['date']=order.date
//               allOrderItem.push(item)
//           })
//       })
//       setorderData(allOrderItem.reverse())
//      }

//     } catch (error) {

//     }
//   }

//   useEffect(() => {
//     loadOrderData()
//   }, [token])
//   return (
//     <div className='border-t pt-16'>
//       <div className='text-2xl' >
//         <Title text1={'MY'} text2={' ORDERS'} />
//       </div>

//       <div>
//         {
//           orderData.map((item, index) => {
//             return <div
//               key={index}
//               className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'
//             >
//               <div className='flex items-center gap-6 text-sm'>
//                 <img
//                   className='w-16 sm:w-20'
//                   src={item.image[0]}
//                 />

//                 <div>
//                   <p className='sm:text-base font-medium'>{item.name}</p>
//                   <div className='flex items-center gap-3 mt-2 text-base text-gray-700'>
//                     <p className='text-lg'>{currency}{item.price}</p>
//                     <p>Quantity: 1</p>
//                     <p>Size: M</p>
//                   </div>
//                   <p className='mt-2'>Date: <span className='text-gray-400'>25, July, 24</span></p>
//                 </div>
//               </div>

//               <div className='md:w-1/2 flex justify-between'>
//                 <div className='flex items-center gap-2'>
//                   <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
//                   <p className='text-sm md:text-base'>Ready to ship</p>
//                 </div>

//                 <button className='border px-4 py-2 text-sm font-medium rounded-sm border-gray-200  '>Track Order</button>
//               </div>

//             </div>
//           })
//         }
//       </div>
//     </div>
//   )
// }

// export default orders

import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/shopcontext'
import Title from '../components/title.jsx'
import { useState } from 'react'
import axios from 'axios'

const orders = () => {

  const { currency, token } = useContext(ShopContext)

  const [orderData, setorderData] = useState([])

  const loadOrderData = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(
        "http://localhost:3000/api/order/userorders",
        {},
        { headers: { token } }
      )

      // ✅ FIX 1: order → orders
      if (response.data.success) {
        let allOrderItem = []

        response.data.orders.map((order) => {   // 👈 FIX

          // ✅ FIX 2: empty items skip
          if (!order.items || order.items.length === 0) return

          order.items.map((item) => {
            item['status'] = order.status
            item['payment'] = order.payment
            item['paymentMethod'] = order.paymentMethod
            item['date'] = order.date
            allOrderItem.push(item)
          })

        })

        setorderData(allOrderItem.reverse())
      }

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [token])

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl' >
        <Title text1={'MY'} text2={' ORDERS'} />
      </div>

      <div>
        {
          orderData.map((item, index) => {
            return <div
              key={index}
              className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'
            >
              <div className='flex items-center gap-6 text-sm'>
                <img
                  className='w-16 sm:w-20'
                  src={item.image?.[0]}   // ✅ FIX 3 (safe image)
                />

                <div>
                  <p className='sm:text-base font-medium'>{item.name}</p>
                  <div className='flex items-center gap-3 mt-1 text-base text-gray-700'>
                    <p >{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p> {/* optional */}
                    <p>Size: {item.size}</p> {/* optional */}
                  </div>
                  <p className='mt-1'>
                    Date: <span className='text-gray-400'>
                      {new Date(item.date).toDateString()}
                    </span>
                  </p>

                   <p className='mt-1'>
                    Payment: <span className='text-gray-400'>
                      {item.paymentMethod}
                    </span>
                  </p>
                </div>
              </div>

              <div className='md:w-1/2 flex justify-between'>
                <div className='flex items-center gap-2'>
                  <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                  <p className='text-sm md:text-base'>{item.status}</p>
                </div>

                <button 
                onClick={loadOrderData}
                className='border px-4 py-2 text-sm font-medium rounded-sm border-gray-200'>
                  Track Order
                </button>
              </div>

            </div>
          })
        }
      </div>
    </div>
  )
}

export default orders