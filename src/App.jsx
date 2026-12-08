import React from 'react'
import {Routes ,Route } from "react-router"
import Layout from "./components/Layout";
import Logo from "./navpages/Logo"
import Login from "./navpages/Login";
import Cart from "./navpages/Cart"
import Wishlist from "./navpages/Wishlist"
import Giftcard from "./navpages/Giftcard"
import Home from "./navpages/Home" ;
import Productscategory from "./navpages/Productscategory";
const App = () => {
  return (
    <>         
       <Routes> 
       <Route path="/" element={<Layout />}>
        <Route path="/products/:category" element={<Productscategory />}/>
        <Route index element={<Home />} />
        <Route path="/logo" element={<Logo />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/giftcard" element={<Giftcard />} />
       </Route>
  
     </Routes>

    </>
  )
}

export default App  ;