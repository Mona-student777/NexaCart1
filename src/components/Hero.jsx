import React from 'react'
import "./Hero.css"
import { TiArrowRight } from "react-icons/ti";

const Hero = () => {
  return ( 
    <>
   <section className="w-full bg-linear-to-r from-purple-50 via-white to-pink-50 overflow-hidden hero-container">

<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16 px-5 sm:px-8 lg:px-12 py-12 md:py-20 hero-section">

  <div className="flex flex-col items-center md:items-start text-center md:text-left hero-details">
    <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
      ✨ Your One-Stop Shopping Destination
    </span>

    
    <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight tracking-tight bg-linear-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
      Shop Smart,
      <br />
      <span className=""> 
        Live Better.
      </span>
    </h1>

    <p className="text-base sm:text-lg text-gray-600 mt-6 max-w-lg leading-relaxed">
      Discover the latest in fashion, electronics, and lifestyle.
      Find everything you love, all in one place.
    </p>


    <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto ">

      <button className="flex items-center cursor-pointer  justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-linear-to-r from-orange-400 via-10% to-pink-400   font-semibold shadow-lg shadow-orange-100 hover:bg-orange-900 hover:-translate-y-1 transition-all duration-300  inset-shadow-sm inset-shadow-indigo-500/50  ">
        Shop Now
        <TiArrowRight className="text-xl" />
      </button>

      <button className="w-full sm:w-auto  cursor-pointer px-8 py-3.5 rounded-full inset-shadow-sm inset-shadow-indigo-500/50  shadow-lg shadow-orange-100 text-purple-500 font-semibold hover:bg-linear-to-r from-orange-300 via-10% to-pink-200    transition-all duration-300">
        Explore Collection
      </button>

    </div>
  
    
    <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-10 text-sm text-gray-600">

      <div className="products-tick">
        <span className="right-ticks">✓</span>
        Quality Products
      </div>

      <div className="products-tick">
        <span className="right-ticks">✓</span>
        Easy Shopping
      </div>

      <div className="products-tick">
        <span className="right-ticks">✓</span>
        Great Deals
      </div>

    </div>

  </div>

   
  <div className="relative w-full max-w-xl mx-auto"> 
    <div className="absolute -top-5 -right-5 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-60"></div>

    <div className="absolute -bottom-5 -left-5 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-60"></div>
    <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/60 border border-white">
      <img
        src="/hero1.jpg"
        alt="Explore our latest fashion and lifestyle collection"
        className="w-full h-64 sm:h-80 md:h-105 lg:w-full object-cover object-center hover:scale-105 transition-transform duration-700"
      />
    </div>

  
    <div className="absolute -bottom-8 left-1 sm:-left-10 bg-white shadow-xl rounded-2xl px-5 py-4 border border-gray-100">

      <p className="text-xs text-gray-500 font-medium">
        Special Offers
      </p>

      <h3 className="text-sm font-extrabold sm-text-1xl text-purple-600">
        Up to 50% OFF
      </h3>

      <p className="text-xs text-gray-500 mt-1">
        On selected products
      </p>

    </div>

  </div>

</div>

 </section> 

  </>
  )
  }



export default Hero;
