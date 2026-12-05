import React from 'react'
import "./Navbar.css";
import {Link} from "react-router"
import { IoSearch } from "react-icons/io5";
import { CiLogin } from "react-icons/ci";
import { FaOpencart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { MdOutlineCardGiftcard } from "react-icons/md";
const Navbar = () => {
  return (
<> 

      <div className="bg-pink-200 py-1 text-center ">
        <h3 className="bg-linear-to-r from-blue-500 via-purple-600 to-red-500 bg-clip-text text-transparent text-sm font-sans">
        Mega Sale Live - Up to 50% Off on Selected Products!
         </h3>
       </div>

      <nav className="bg-cream shadow-md w-full px-4 lg:px-8 py-2">

        <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">

          <Link
            to="/logo"
            className="text-2xl font-bold text-slate-900"
          >
            ShopEase
          </Link>

           
          <div className="order-3 lg:order-0 w-full lg:flex-1 lg:max-w-xl lg:mx-8">
            <div className="flex items-center border pointer-events-auto border-blue-300 rounded-full overflow-hidden  focus-within:border-blue-500">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-3 py-3 outline-none text-sm"
              />

              <button className="px-8 py-2  text-purple-800">
                <IoSearch className="w-5 h-5" />
              </button>
            </div>
          </div>

        
          <div className="flex items-center gap-3 sm:gap-5 text-gray-700 text-sm sm:text-base">

            <Link to="/" className="hover:text-blue-600 font-medium">
              Home
            </Link>

            <Link to="/login" className="flex items-center gap-1 hover:text-blue-600">
              <CiLogin className="text-xl" />
              <span>Login</span>
            </Link>

            <Link to="/cart" className="flex items-center gap-1 hover:text-blue-600">
              <FaOpencart className="text-xl" />
              <span>Cart</span>
            </Link>

            <Link to="/wishlist" className="flex items-center gap-1 hover:text-blue-600">
              <CiHeart className="text-xl" />
              <span>Wishlist</span>
            </Link>

            <Link to="/giftcard" className="hover:text-blue-600">
              <MdOutlineCardGiftcard className="text-xl" />
            </Link>

          </div>
        </div>
      </nav>
</>
  )
}

export default Navbar;









// import React, { useState } from "react";
// import "./Navbar.css";
// import { Link } from "react-router";

// import { IoSearch } from "react-icons/io5";
// import { CiLogin, CiHeart } from "react-icons/ci";
// import { FaOpencart } from "react-icons/fa";
// import { MdOutlineCardGiftcard } from "react-icons/md";
// import { HiMenu, HiX } from "react-icons/hi";

// const Navbar = () => {

//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <>
//       {/* Offer Strip */}
//       <div className="bg-pink-200 py-2 px-2 text-center">
//         <h3 className="bg-linear-to-r from-blue-500 via-purple-600 to-red-500 bg-clip-text text-transparent text-xs sm:text-sm font-semibold">
//           Mega Sale Live - Up to 50% Off on Selected Products!
//         </h3>
//       </div>

//       <nav className="bg-cream shadow-md w-full px-4 sm:px-6 lg:px-8 py-3">

//         <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

//           {/* Logo */}
//           <Link
//             to="/"
//             onClick={closeMenu}
//             className="text-2xl font-bold text-slate-900 shrink-0"
//           >
//             ShopEase
//           </Link>

//           {/* Desktop Search */}
//           <div className="hidden lg:flex flex-1 max-w-xl mx-8">
//             <div className="flex items-center w-full border border-blue-300 rounded-full overflow-hidden focus-within:border-blue-500">

//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 className="w-full px-4 py-3 outline-none text-sm bg-transparent"
//               />

//               <button className="px-5 py-3 text-purple-700">
//                 <IoSearch className="w-5 h-5" />
//               </button>

//             </div>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden lg:flex items-center gap-5 text-gray-700">

//             <Link to="/" className="hover:text-blue-600 font-medium">
//               Home
//             </Link>

//             <Link to="/login" className="flex items-center gap-1 hover:text-blue-600">
//               <CiLogin className="text-xl" />
//               Login
//             </Link>

//             <Link to="/cart" className="flex items-center gap-1 hover:text-blue-600">
//               <FaOpencart className="text-xl" />
//               Cart
//             </Link>

//             <Link to="/wishlist" className="flex items-center gap-1 hover:text-blue-600">
//               <CiHeart className="text-xl" />
//               Wishlist
//             </Link>

//             <Link to="/giftcard" className="hover:text-blue-600">
//               <MdOutlineCardGiftcard className="text-xl" />
//             </Link>

//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMenuOpen(!menuOpen)}
//             className="lg:hidden text-2xl text-gray-800"
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//           >
//             {menuOpen ? <HiX /> : <HiMenu />}
//           </button>

//         </div>

//         {/* Mobile Search */}
//         <div className="lg:hidden mt-4">
//           <div className="flex items-center border border-blue-300 rounded-full overflow-hidden focus-within:border-blue-500">

//             <input
//               type="text"
//               placeholder="Search products..."
//               className="w-full px-4 py-2.5 outline-none text-sm bg-transparent"
//             />

//             <button className="px-4 py-2.5 text-purple-700">
//               <IoSearch className="text-xl" />
//             </button>

//           </div>
//         </div>

//         {/* Mobile Navigation */}
//         {menuOpen && (
//           <div className="lg:hidden flex flex-col gap-4 mt-4 py-4 border-t border-gray-200 text-gray-700">

//             <Link to="/" onClick={closeMenu}>Home</Link>

//             <Link to="/login" onClick={closeMenu} className="flex items-center gap-2">
//               <CiLogin className="text-xl" />
//               Login
//             </Link>

//             <Link to="/cart" onClick={closeMenu} className="flex items-center gap-2">
//               <FaOpencart className="text-xl" />
//               Cart
//             </Link>

//             <Link to="/wishlist" onClick={closeMenu} className="flex items-center gap-2">
//               <CiHeart className="text-xl" />
//               Wishlist
//             </Link>

//             <Link to="/giftcard" onClick={closeMenu} className="flex items-center gap-2">
//               <MdOutlineCardGiftcard className="text-xl" />
//               Gift Cards
//             </Link>

//           </div>
//         )}

//       </nav>
//     </>
//   );
// };

// export default Navbar;
