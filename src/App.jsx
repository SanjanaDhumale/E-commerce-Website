import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Shop from "./pages/Shop";
import ShopCategory from "./pages/ShopCategory";
import Card from "./pages/Card";
import LoginSignUp from "./pages/LoginSignUp";
import Product from "./pages/Product";
import Footer from "./components/Footer/Footer";
import men_banner from './components/Assets/banner_mens.png'
import women_banner from './components/Assets/banner_women.png'
import kids_banner from './components/Assets/banner_kids.png'


function App() {
  return (
    <>
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Shop/>} />
        <Route 
            path="/men" 
            element={<ShopCategory banner={men_banner} category={"men"} />} />
        <Route path="/women" element={<ShopCategory banner={women_banner} category={"women"} />} />
        <Route path="/kid" element={<ShopCategory banner={kids_banner} category={"kid"} />} />

        <Route path="/product" element={<Product/>} >
          <Route path=':productId' element={<Product/>} />
        </Route>

        <Route path="/cart" element={<Card />}/>
        <Route path="/login" element={<LoginSignUp />} />

      </Routes>
      <Footer/>    {/*footer should be visible on every page so wriiten in App.jsx*/}
    </BrowserRouter>
      
    </>
  )
}


export default App