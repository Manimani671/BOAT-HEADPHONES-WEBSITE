import React from 'react'
import { useDispatch } from 'react-redux';
import { addtocart } from '../products/Product.slice'
import { Link } from 'react-router-dom';
import { useState } from 'react';


export default function Card2({item}) {
  const dispatch=useDispatch()
  const [color,setcolor]=useState("green")
  function formatCurrency(amount) {
    if (isNaN(amount)) return "";
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }

  return (
    <div>
       <div class="cards-container ps-5 ">

      <div class="card pt-2 bg-dark border border-secondary " style={{maxwidth:"350px"}}   key={item.id}>
    <Link to={`/product/${item.id}`}>  <img src={item.images[0]} class="card-img-top w-75"
          alt="JBL Live 660NC"/></Link>
        <div class="card-body bg-black mt-2">
        
            <div className="text-center">
            <span role="img" aria-label="star" className='text-danger '  >★★★★★</span>
            </div>
          <h5 class="live text-white mt-1 text-center ">{item.title}</h5>
          <p class="card-text over text-white opacity-75 mt-2 text-center">{item.info}</p>
          <hr class="text-white"/>
          <p class="noise text-white text-center">{formatCurrency(item.finalPrice)} <del>
                 {formatCurrency(item.originalPrice)}</del></p>
          <button class="btn  w-100 hover"style={{backgroundColor:color ,transition: "background-color 0.2s ease"}}onClick={()=>{   setcolor(col=>col==="green"?"red":"green")
          dispatch(addtocart(item))} 
         }>Add to cart</button>
        </div>
      </div>
      
    </div>
    </div>
   
  )
}
