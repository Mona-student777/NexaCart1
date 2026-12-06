import React from 'react'
import "./ProductsCategory.css"
import {useParams} from "react-router"
import { FaIndianRupeeSign } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";

const Productscategory = () => {
  const {category} =useParams();
  return (
  <>
     <div className="  grid grid-cols-2  mt-10 gap-5 justify-start max-w-7xl px-5 py-6  products-category">
       <aside className=" max-w-5xl gap-4 mx-auto  border px-10 py-8 border-gray-300  filter ">
           <div className=" flex flex-col justify-center items-start gap-5 ">
         <h2 className="font-mono capitalize text-2xl  ">Filter</h2>

         <div className="filter categories">
          <div className="filter-category">
          <span>Category</span>
          <MdKeyboardArrowDown />
          </div>
         </div>
         
        <div className="filter gender">
          <div className="filter-category">
            <span>Gender</span>
            <MdKeyboardArrowDown /> 
          </div>

        </div>

        <div className="filter color">
          <div className="filter-category">
            <span>Color</span>
            <MdKeyboardArrowDown />
          </div>
        </div>
        
        <div className="filter fabric">
          <div className="filter-category">
            <span>Fabric</span>
            <MdKeyboardArrowDown />
          </div>
        </div>

        <div className="price">
          <h2>Price</h2>
          <span> < FaIndianRupeeSign /> 500 - < FaIndianRupeeSign /> 5000</span>
          <input type="range" />
        </div>

        <div className="filter rating">
         <div className="filter-category">
          <span>Rating</span>
          <MdKeyboardArrowDown />
         </div>
        </div>

        <div className="filter occassion">
          <div className="filter-category">
            <span>Occassion</span>
            <MdKeyboardArrowDown />
          </div>
        </div>

        <div className="filter combo">
          <div className="filter-category">
            <span>Combo</span>
            <MdKeyboardArrowDown />
          </div>
        </div>

        <div className="filter country">
          <div className="filter-category">
            <span>Country of Origin</span>
            <MdKeyboardArrowDown />
          </div>
        </div>

        <div className="filter type">
          <div className="filter-category">
            <span>Type</span>
            <MdKeyboardArrowDown />
          </div>
        </div>
</div>
       </aside>
       <section className=" ">
    
          <div className="card-sort">
            <div >
             <span>Home / Clothing Add</span>
             <span>{category} </span>
             <span>Explore the all latest collection</span>
            </div>

            <div className="soty-by">
              <select >
                <option value="popular">  Sort by : popularity  </option>
                <option value="low"> Price :Low to High</option>
                <option value="high"> Price : High to Low</option>
                <option value="newes"> Newest Firt</option>
              </select>
            </div>
          </div>
    
           <div className=" bg-cream cart-container">
            <div className=" grid grid-cols-3  gap-5 card">
            {[1,2,3,4,5].map((card)=>{
              return <div key={card}>
                   <img src="/home decor.jpg"  className="h-50 w-50 object-cover items-center rounded-4xl" alt="" />
                 <h2>{category}</h2>
                  <div className=" flex items-center justify-start price"> < FaIndianRupeeSign /> 599 </div>
                   <span> Size : M, L, XL, XXL</span>
                  <div className="colors">
                    <span>Color :</span>
                     <button className="bg-gray-400 h-3 w-3 rounded-full "> </button>
                     <button className="bg-amber-400 h-3 w-3 rounded-full "> </button>
                     <button className="bg-green-400 h-3 w-3 rounded-full "> </button>
                     <button className="bg-blue-400 h-3 w-3 rounded-full "> </button>
                  </div>
                </div>

            })}
            </div>
           </div>
       </section>
     </div>




{/* 

<div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
  <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
    <h2 className="mb-5 text-2xl font-semibold">Filter</h2>

    <div className="space-y-1">
      {[
        "Category",
        "Gender",
        "Color",
        "Fabric",
        "Rating",
        "Occasion",
        "Combo",
        "Country of Origin",
        "Type",
      ].map((filter) => (
        <button
          key={filter}
          type="button"
          className="flex w-full items-center justify-between border-b border-gray-100 py-3 text-left text-sm font-medium text-gray-700 transition hover:text-gray-950"
        >
          <span>{filter}</span>
          <MdKeyboardArrowDown className="h-5 w-5" aria-hidden="true" />
        </button>
      ))}
    </div>

    <div className="pt-5">
      <h3 className="mb-2 font-semibold text-gray-900">Price</h3>
      <label
        htmlFor="price-range"
        className="flex items-center gap-1 text-sm text-gray-600"
      >
        <FaIndianRupeeSign aria-hidden="true" />
        500 – <FaIndianRupeeSign aria-hidden="true" />
        5000
      </label>
      <input
        id="price-range"
        type="range"
        min="500"
        max="5000"
        className="mt-3 w-full accent-gray-900"
      />
    </div>
  </aside>

  <section className="min-w-0">
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <nav aria-label="Breadcrumb" className="mb-2 text-sm text-gray-500">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span>Clothing</span>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{category}</span>
        </nav>

        <h1 className="text-2xl font-semibold text-gray-900">{category}</h1>
        <p className="mt-1 text-sm text-gray-500">
          Explore the latest collection
        </p>
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <span className="shrink-0">Sort by</span>
        <select
          defaultValue="popular"
          className="min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
        >
          <option value="popular">Popularity</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="newest">Newest First</option>
        </select>
      </label>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {[1, 2, 3, 4, 5].map((card) => (
        <article
          key={card}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white p-3 transition hover:shadow-md"
        >
          <img
            src="/home decor.jpg"
            alt={`${category} product`}
            className="aspect-square w-full rounded-lg object-cover"
          />

          <div className="space-y-2 p-1 pt-3">
            <h2 className="font-medium text-gray-900">{category}</h2>

            <p className="flex items-center gap-1 font-semibold text-gray-900">
              <FaIndianRupeeSign aria-hidden="true" />
              599
            </p>

            <p className="text-sm text-gray-500">Sizes: M, L, XL, XXL</p>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Colors:</span>
              {["bg-gray-400", "bg-amber-400", "bg-green-400", "bg-blue-400"].map(
                (color, index) => (
                  <span
                    key={color}
                    className={`h-4 w-4 rounded-full ${color}`}
                    aria-label={`Color option ${index + 1}`}
                  />
                )
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
</div> */}

  </>
  )
}

export default Productscategory