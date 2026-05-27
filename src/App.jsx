import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home.jsx'
import Collection from './pages/collection.jsx'
import About from './pages/about.jsx'
import Contact from './pages/contact.jsx'
import Product from './pages/product.jsx'
import Cart from './pages/cart.jsx'
import Login from './pages/login.jsx'
import Placeorder from './pages/placeorder.jsx'
import Orders from './pages/orders.jsx'
import Navbar from './components/navbar.jsx'
import Footer from './components/footer.jsx'
import Searchbar from './components/searchbar.jsx'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import  VerifyStripe  from './pages/verify.jsx'

const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <Searchbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collection />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/placeorder' element={<Placeorder />} />
        <Route path='/orders' element={<Orders />} />
        <Route path="/verify" element={<VerifyStripe />} />
      </Routes>

      <Footer />

    </div>
  )
}

export default App
