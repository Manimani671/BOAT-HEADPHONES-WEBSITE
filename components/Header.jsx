import React, { useContext } from 'react'

import "../components/style.css"

import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Mycontent } from '../mycontext/Mycontext';




export default function Header() {
    
function formatCurrency(amount) {
  if (isNaN(amount)) return "";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}
   
  const details=useContext(Mycontent)

    const mani = useMemo(() => details.filter(item => item.tag === 'hero-product'), [details]);

  return (
    <div id="carouselExampleDark" className="carousel carousel-dark slide " data-bs-ride="carousel">
      
 
      <div className="carousel-indicators">
        {mani.map((item, index) => (
          <button
            key={item.id}
            type="button"
            data-bs-target="#carouselExampleDark"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : undefined}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
      <div className="carousel-inner bg-dark">
  

   
      <div className="carousel-inner bg-dark">
        {mani.map((item, index) => (
          <div
            key={item.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
            data-bs-interval="2000"
          >
          <Link to={`product/${item.id}`}>  <img
              src={item.images[0]}
              className="d-block w-50 float-end"
              alt={item.title}
              style={{ maxHeight: "640px" }}
            /></Link>
            <div className=" mat carousel-caption d-none d-md-block  w-50 text-white">
            <h1>{item.title}</h1>
            <p>{item.tagline}</p>
           <p className="ms-5 ">
                
                  { formatCurrency(item.finalPrice)}{" "}
                  <del>
                      
                
                    { formatCurrency(item.originalPrice)}
                  </del>
                </p>

           

      
              <button class="btn btn-danger w-35" >Shop Now</button>
          </div>
        </div>

           


              
            
         
        ))}
      </div>

      
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleDark"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleDark"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    
  
 </div>
 </div>
  )}


  
  
  
