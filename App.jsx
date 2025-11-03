import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import "/src/components/style.css"
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header';
import Futute from "./components3/Future"




import Productdetails from './components3/Productdetails'
import Cart from './components3/Cart'

import Product from './components/Product';
import Home from './components3/Home';
import Homeheader from './components3/Homeheader';
import Layout from './components3/Layout';


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={
          <>
            <Header/>
            <Product/>
            <Homeheader/>
            <Futute/>
          </>
        } />
       
        <Route path="Cart" element={<Cart/>} />
        <Route path="All" element={<Home/>} />
    
        <Route path="product/:id" element={<Productdetails/>}>
          
        </Route>
      </Route>
    </Routes>
  )
}
