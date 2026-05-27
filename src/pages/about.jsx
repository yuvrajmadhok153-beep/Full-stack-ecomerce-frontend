import React from 'react'
import Title from '../components/title.jsx'
import { assets } from '../assets/assets.js'
import NewsletterBox from '../components/newsletterbox.jsx'

const about = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={' US'} />
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img
          className='w-full md:max-w-[450px]'
          src={assets.about_img} />

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>We are dedicated to bringing you the latest fashion trends with a focus on quality, comfort, and style. Our collection is carefully designed to suit every personality and occasion, making fashion simple and accessible for everyone.</p>
          <p>We believe in delivering not just products, but a smooth and enjoyable shopping experience. From everyday wear to special outfits, we aim to provide clothing that makes you feel confident and comfortable.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our mission is to deliver stylish high-quality clothing that fits every lifestyle and occasion
            we aim to make fashion affordable accessible and comfortable for everyone
            we focus on creating a smooth shopping experience with trust and customer satisfaction
          </p>
        </div>
      </div>

      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={' CHOOSE US'} />
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>
            We ensure every product meets high-quality standards through careful selection, reliable materials, and strict quality checks to provide the best experience for our customers.
          </p>
        </div>

        <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600' >
            We make shopping convenient with an easy-to-use platform, secure payments, fast delivery, and a smooth experience for every customer.
          </p>
        </div>

        <div className='border border-gray-300 px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600' >
            We provide exceptional customer service by offering quick support, reliable assistance, and a friendly experience to ensure customer satisfaction at every step.
          </p>
        </div>

      </div>

      <NewsletterBox />
    </div>
  )
}

export default about

