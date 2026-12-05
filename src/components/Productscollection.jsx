import React from 'react'
import {Link} from "react-router"


const Productscollection = () => {
     
     let productsitems=[
          {
               id:1,
               img:"men's.jpg",
               name:"Men's Fashion",
               category:"Men's Fashion",
                   price:299
          },      
          {
               
               id:2,
               img:"women's.jpg ",
               name:"Women's Fashion",
              category:"Women's Fashion",
         price:299
          },
          { 
               id:3,
               img:"electronic.jpg ",
               name:"Electronic",
               category:"Electronic",
         price:299
          },
          { 
               id:4,
               img:"footwear.jpg ",
               name:"Footwear",
              category:"Footwear",
         price:299
          },
          { 
               id:5,
               img:"accessories.jpg ",
               name:"Accessories",
              category:"Accessories",
         price:299
          },
          { 
               id:6,
               img:"home decor.jpg ",
               name:"Home Decore",
           category:"Home Decore",
         price:299
          },
          { 
               id:7,
               img:"beauty.jpg ",
               name:"Beauty",
               category:"Beauty",
         price:299
          },
     ]
  return (
  <>
   <section className=" mt-5 w-full flex  justify-center  bg-linear-to-r from-cream via-50% to-white px-10 py-5   prodcts-container">

        <div className=" max-w-7xl max-auto  flex flex-nowrap gap-4 snap-x scroll-smooth  snap-mandatory scrollbar-hide toch-pan-x overflow-x-auto lg:overflow-x-hidden">
          {productsitems.map((items)=>{
               return <div key={items.id} className=" flex flex-col items-center shrink-0 snap-start  basis-[calc((100%-0.75rem)/3)]   md:basis-[calc((100%-2.25rem)/4)] lg:basis-[calc((100%-4.5rem)/7)] gap-2  ">
                    <Link to={`/category/${items.category}`}>
                    <img src={items.img} alt={items.name} className="h-40 w-40 cursor-pointer max-w-40 hover:scale-105  duration-300  object-fill rounded-4xl" />
                    <span className="text-orange-950 text-1xl font-sans"> {items.name}</span> 
                     </Link>
                        </div>
                  
              })}

     
          
        </div>   
     
   </section>



  </>
  )
}

export default Productscollection