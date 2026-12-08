// import React from 'react'
// import "./ProductsCategory.css"
// import {useParams} from "react-router"
// import {Link} from "react-router" 
// import { FaIndianRupeeSign } from "react-icons/fa6";
// import { MdKeyboardArrowDown } from "react-icons/md";
// import  {useState , useEffect } from "react";



// const Productscategory = () => {
//   const categories = [
//     "womens-dresses",
//     "womens-shoes",
//     "womens-bags",
//     "womens-jewellery"
//   ];

//   const {category} =useParams();
//   const [products,setproducts]= useState([]);
//   const [Loading,setLoading]= useState(true);
//   const [error,seterror]=useState(null);

//   useEffect(()=>{
//     async function fetchProducts(){
//       try{
//         setLoading(true);
//         seterror(null);
//         const response =await fetch(`https://dummyjson.com/products/category/${category}`);
//         const requests = categories.map((category) =>
//           fetch(`https://dummyjson.com/products/category/${category}`)
//         );
//         const responses = await Promise.all(requests);
//         if(!response.ok){
//           throw new Error("faild to fetch PRoducts");
    
//         }
//         const data =await response.json();
//         console.log("fetched Products:", data.products);
//         setproducts(data.products);
//           console.log("products state upadted :", products);
//       }catch(error){
//         console.log("error fetching products:", error);
//     seterror(error);
//       }finally{
//         setLoading(false);
//       }
//     }
//     fetchProducts()
//   },[category])

//   return (
//   <>

// <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">
//   <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5 ">
//     <h2 className="mb-5 text-2xl font-semibold">Filter</h2>
    
//     <div className="space-y-1">
//       {[
//         "Category",
//         "Gender",
//         "Color",
//         "Fabric",
//         "Rating",
//         "Occasion",
//         "Combo",
//         "Country of Origin",
//         "Type",
//       ].map((filter) => (
//         <button
//           key={filter}
//           type="button"
//           className="flex w-full items-center justify-between border-b border-gray-100 py-3  text-left text-sm font-medium text-gray-700 transition hover:text-gray-950"
//         >
//           <span>{filter}</span>
//           <MdKeyboardArrowDown className="h-5 w-5" aria-hidden="true" />
//         </button>
//       ))}
//     </div>

//     <div className="pt-8">
//       <h3 className="mb-2 font-semibold text-gray-900">Price</h3>
//       <label
//         htmlFor="price-range"
//         className="flex items-center gap-1 text-sm text-gray-600"
//       >
//         <FaIndianRupeeSign aria-hidden="true" />
//         500 - <FaIndianRupeeSign aria-hidden="true" />
//         5000
//       </label>
//       <input
//         id="price-range"
//         type="range"
//         min="500"
//         max="5000"
//         className="mt-3 w-full accent-gray-900"
//       />
//     </div>
//   </aside>

//   <section className="min-w-0">
//     <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//       <div>
//         <nav aria-label="Breadcrumb" className="mb-2 text-sm capitalize font-serif text-gray-500">
//        <Link to="/"> <span className="hover:text-gray-500 "> Home </span></Link>
//           <span className="mx-2">/</span>
//           <span>Clothing</span>
//           <span className="mx-2">/</span>
//           <span className="text-gray-900">{category}</span>
//         </nav>

//         <h1 className="text-2xl font-semibold text-gray-900">{category}</h1>
//         <p className="mt-1 text-sm text-gray-500">
//           Explore the latest collection
//         </p>
//       </div>

//       <label className="flex items-center gap-2 text-sm text-gray-600">
//         <span className="shrink-0">Sort by</span>
//         <select
//           defaultValue="popular"
//           className="min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
//         >
//           <option value="popular">Popularity</option>
//           <option value="low">Price: Low to High</option>
//           <option value="high">Price: High to Low</option>
//           <option value="newest">Newest First</option>
//         </select>
//       </label>
//     </div>




//     <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
//       {Loading && <p> Loading Products...</p>}
   
//       {products.map((card) => (

//         <article
//           key={card.id}
//           className="overflow-hidden rounded-xl border border-gray-200 bg-white p-3 transition hover:shadow-md"
//         >
//           <img
//             src={card.thumbnail}
//             alt={card.title}   // {`${category} product`}
//             className="aspect-square w-full rounded-lg sm:grid-cols-2 gap:2  object-cover"
//           />

//           <div className="space-y-2 p-1 pt-3">
//             <h2 className="font-medium text-gray-900">{card.title}</h2>

//             <p className="flex items-center gap-1 font-semibold text-gray-900">
//               <FaIndianRupeeSign aria-hidden="true" />
//             {card.price}
//             </p>

//             <p className="text-sm text-gray-500">Sizes: M, L, XL, XXL</p>

//             <div className="flex items-center gap-2">
//               <span className="text-sm text-gray-500">Colors:</span>
//               {["bg-gray-400", "bg-amber-400", "bg-green-400", "bg-blue-400"].map(
//                 (color, index) => (
//                   <span
//                     key={color}
//                     className={`h-4 w-4 rounded-full ${color}`}
//                     aria-label={`Color option ${index + 1}`}
//                   />
//                 )
//               )}
//             </div>
//           </div>   
//         </article>
//       ))}
//       {error && <p className="text-red-500">Error: {error.message}</p>}
//       {!Loading && !error && products.length === 0 && (
//         <p className="text-red-600">No products found in the category</p>
//       )}
//     </div>
//   </section>
// </div>

//   </>
//   )
// }

// export default Productscategory









import React, { useState, useEffect } from "react";
import "./ProductsCategory.css";
import { useParams, Link } from "react-router";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";

// 1. Map NexaCart categories to API categories
const categoryMapping = {
  "Men's Fashion": ["mens-shirts", "mens-shoes", "mens-watches"],

  "Women's Fashion": [
    "womens-dresses",
    "womens-shoes",
    "womens-bags",
    "womens-jewellery",
  ],

  Electronic: ["smartphones", "laptops", "tablets"],

  Footwear: ["mens-shoes", "womens-shoes"],

  Accessories: [
    "womens-bags",
    "mens-watches",
    "womens-jewellery",
    "sunglasses",
  ],

  "Home Decor": ["home-decoration", "furniture"],

  Beauty: ["beauty", "skin-care", "fragrances"],
};

const Productscategory = () => {
  const { category } = useParams();

  const [products, setproducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 2. Fetch products from multiple categories
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const categories = categoryMapping[category];

        if (!categories) {
          throw new Error("Category not found");
        }

        // Create multiple API requests
        const requests = categories.map((apiCategory) =>
          fetch(
            `https://dummyjson.com/products/category/${apiCategory}`
          )
        );

        // Wait for all API requests
        const responses = await Promise.all(requests);

        // Check API responses
        const failedResponse = responses.find(
          (response) => !response.ok
        );

        if (failedResponse) {
          throw new Error("Failed to fetch products");
        }

        // Convert responses into JSON
        const results = await Promise.all(
          responses.map((response) => response.json())
        );

        // Combine all product arrays
        const allProducts = results.flatMap(
          (result) => result.products
        );

        setproducts(allProducts);

      } catch (error) {
        setError(error.message);
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [category]);

  return (
    <>
      <div className="mx-auto mt-8 grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)]">

        {/* FILTER SECTION */}
        <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">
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
                className="flex w-full items-center justify-between border-b border-gray-100 py-3 text-left text-sm font-medium text-gray-700"
              >
                <span>{filter}</span>
                <MdKeyboardArrowDown className="h-5 w-5" />
              </button>
            ))}
          </div>

          <div className="pt-8">
            <h3 className="mb-2 font-semibold">Price</h3>

            <label className="flex items-center gap-1 text-sm text-gray-600">
              <FaIndianRupeeSign />
              500 - <FaIndianRupeeSign /> 5000
            </label>

            <input
              type="range"
              min="500"
              max="5000"
              className="mt-3 w-full accent-gray-900"
            />
          </div>
        </aside>

        {/* PRODUCTS SECTION */}
        <section className="min-w-0">

          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <nav className="mb-2 text-sm capitalize text-gray-500">
                <Link to="/">Home</Link>
                <span className="mx-2">/</span>
                <span>{category}</span>
              </nav>

              <h1 className="text-2xl font-semibold">
                {category}
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Explore the latest collection
              </p>
            </div>

            <label className="flex items-center gap-2 text-sm">
              Sort by
              <select
                defaultValue="popular"
                className="rounded-lg border border-gray-300 px-3 py-2"
              >
                <option value="popular">Popularity</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </label>
          </div>

          {/* LOADING */}
          {loading && (
            <p className="py-10 text-center">
              Loading products...
            </p>
          )}

          {/* ERROR */}
          {error && (
            <p className="py-10 text-center text-red-500">
              {error}
            </p>
          )}

          {/* EMPTY PRODUCTS */}
          {!loading && !error && products.length === 0 && (
            <p className="py-10 text-center">
              No products found.
            </p>
          )}

          {/* PRODUCT CARDS */}
          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

              {products.map((card) => (
                <article
                  key={card.id}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white p-3 transition hover:shadow-md"
                >
                  <img
                    src={card.thumbnail}
                    alt={card.title}
                    className="aspect-square w-full rounded-lg object-cover"
                  />

                  <div className="space-y-2 p-1 pt-3">
                    <h2 className="font-medium text-gray-900">
                      {card.title}
                    </h2>

                    <p className="flex items-center gap-1 font-semibold">
                      <FaIndianRupeeSign />
                      {card.price}
                    </p>

                    <p className="text-sm text-gray-500">
                      Rating: {card.rating}
                    </p>
                  </div>
                </article>
              ))}

            </div>
          )}
        </section>
      </div>
    </>
  );
};

export default Productscategory;


