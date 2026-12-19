import React from 'react'
import Banner from '../compotents/home/Banner'
import Hero from '../compotents/home/hero'
import Features from '../compotents/home/Features'
import Testimonials from '../compotents/home/Testimonials'
import CallToAction from '../compotents/home/CallToAction'
import Footer from '../compotents/home/Footer'
 
 const Home = () => {
     return (
         <div>
             <Banner/>
             <Hero />
             <Features/>
            < Testimonials/>
            <CallToAction/>
            <Footer/>
         </div>
     )
 }
 
 export default Home 