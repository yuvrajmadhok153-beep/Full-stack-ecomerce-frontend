import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/shopcontext.jsx'
import { assets } from '../assets/assets'
import Title from '../components/title.jsx'
import Productitem from '../components/productitem.jsx'


const collection = () => {

  const { products , search, showSearch,} = useContext(ShopContext)
  const [filterProducts, setfilterProducts] = useState([])
  const [showFilter, setshowFilter] = useState([])
  const [sortType, setsortType] = useState('relavent')


  const [category, setcategory] = useState([])
  const [subcategory, setsubcategory] = useState([])

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setcategory(prev => prev.filter(item => item !== e.target.value))
    } else {

      setcategory(prev => [...prev, e.target.value])
    }
  }


  const toggleSubCategory = (e) => {
    if (subcategory.includes(e.target.value)) {
      setsubcategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setsubcategory(prev => [...prev, e.target.value])
    }
  }


  const applyFilter=()=>{
    let productsCopy=products.slice();

    if(showSearch && search){
      productsCopy=productsCopy.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }

    if(category.length > 0 ){
      productsCopy=productsCopy.filter(item => category.includes(item.category))
    }

    if(subcategory.length > 0){
      productsCopy=productsCopy.filter(item =>subcategory.includes(item.subCategory) )
    }

    setfilterProducts(productsCopy)
  }


  const sortProducts=()=>{
     let fpCopy=filterProducts.slice();

     switch(sortType){
       case 'low-high' : 
       setfilterProducts(fpCopy.sort((a,b)=>(a.price - b.price)))
       break;

       case 'high-low' :
        setfilterProducts(fpCopy.sort((a,b)=>(b.price - a.price)))
        break;

        default:
          applyFilter()
          break;
     }
  }


  useEffect(()=>{
    applyFilter();
  },[category,subcategory,search,showSearch,products])


  useEffect(()=>{
      sortProducts();
  },[sortType])


  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t '>

      {/* filter options */}

      <div className='min-w-60'>
        <p onClick={() => setshowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2  '>FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} />
        </p>
        {/* category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>

          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Men'}
                onChange={toggleCategory}
              />Men
            </p>

            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Women'}
                onChange={toggleCategory}
              />Women
            </p>

            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Kids'}
                onChange={toggleCategory}
              />Kids
            </p>
          </div>
        </div>
        {/* subcategory filter */}

        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '' : 'hidden'} sm:block`}>

          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Topwear'}
                onChange={toggleSubCategory}
              />Topwear
            </p>

            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Bottomwear'}
                onChange={toggleSubCategory}
              />Bottomwear
            </p>

            <p className='flex gap-2'>
              <input
                className='w-3 '
                type='checkbox'
                value={'Winterwear'}
                onChange={toggleSubCategory}
              />Winterwear
            </p>
          </div>
        </div>


      </div>

      {/* right side */}

      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title
            text1={'ALL'}
            text2={'COLLECTIONS'}
          />

          {/* product sort */}

          <select onChange={(e)=>setsortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2 capitalize'>
            <option value="relavent">Sort by: relavent</option>
            <option value="low-high">Sort by:low-high</option>
            <option value="high-low">Sort by:high-low</option>
          </select>
        </div>


        {/* map products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => {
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
    </div>
  )
}

export default collection
