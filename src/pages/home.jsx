import React from 'react'
import Hero from '../components/hero.jsx'
import Latestcollection from '../components/latestcollection.jsx'
import Bestseller from '../components/bestseller.jsx'
import Ourpolicy from '../components/ourpolicy.jsx'
import Newsletterbox from '../components/newsletterbox.jsx'

const home = () => {
  return (
    <div>
     <Hero />
     <Latestcollection />
     <Bestseller />
     <Ourpolicy />
     <Newsletterbox />
    </div>
  )
}

export default home
