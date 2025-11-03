
import React, { useState } from 'react'
import Products from "../products/Productsdata";
import { useParams } from 'react-router-dom';
import Card2 from './Card2';

import { useDispatch } from 'react-redux';
import { addtocart } from '../products/Product.slice'
import ProductOverview from "./ProductOverview"
import ProductReviews from "./ProductReviews"
import ProductSpecs from './ProductSpecs';



function formatCurrency(amount) {
  if (isNaN(amount)) return "";
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}


export default function Productdetails() {
  const [presentimg,setimage]=useState();


   const dispatch=useDispatch()
   const [details,setdetails]=useState("Review")
   const mani=[
    "specification",
    "Review",
    "Overview"
   ]
  


  const { id } = useParams();
  const productid = Products.find((item) => item.id == id);
  console.log(productid);
  if (!productid) {
    return <p> no data found</p>;
  }
const relatedProducts = Products.filter(
  (item) => item.category === productid.category && item.id !== productid.id
);
console.log(relatedProducts);
  

  return (
    <div classname="">
      <div style={{
       
        display: "flex ",
        background: "#111215",
        color: "#d8deeb",
        borderRadius: 16,
        padding: 32,
      
       
        height:"100vh",
        width:"100vw",
        gap: 48
  
      }}>
       
        <div >
          {productid.images.map((url, idx) => (
            <div
              key={idx}
              style={{
                marginBottom: 16,
                border: idx === 0 ? "2px solid #cdcfd1" : "none",
                borderRadius: 8,
                opacity: idx === 0 ? 1 : 0.4
              }}
              onClick={() => setimage(url)}
            >
              <img src={url} alt="" width={120} height={90} style={{ borderRadius: 12 }} />
            </div>
          ))}
        </div>

   
        <div>
          <img src={presentimg||productid.images[0]} alt="" width={600} height={370} style={{ borderRadius: 18 }} />
        </div>

        <div style={{ flex: 1,  }}>
          <h2 style={{ color: "#e9eefb" }}>{productid.title}</h2>
      
        
          <p style={{ color: "#e9eefb" }}>{productid.info}</p>

          <div style={{ fontWeight: 400, fontSize: 17, letterSpacing: 0.2 }}>
            {productid.subtitle}
          </div>
        
          <div style={{ margin: "10px 0" }}>
            <span role="img" aria-label="star" style={{ color: "#ed263d" }}>★★★★★</span>
            <span style={{ marginLeft: 6 }}>|{productid.ratings} Ratings</span>
            <hr></hr>
          </div>
       
          <div style={{ margin: "14px 0 6px 0", fontSize: 32, display: "flex ", alignItems: "center" }}>
            <span style={{ fontWeight: "bold" }}>{formatCurrency(productid.finalPrice)}</span>
            <span style={{
              textDecoration: "line-through",
              color: "#7e7e89",
              marginLeft: 16,
              fontSize: 24
            }}>
              {formatCurrency(productid.originalPrice)}
            </span>
          </div>
          <div style={{ color: "#2fa84f", marginBottom: 12, fontSize: 17 }}>
            You save: {formatCurrency(productid.originalPrice - productid.finalPrice)} (33%)
          </div>
       
          <div>
            <span style={{
              background: "#09b81a",
              color: "#fff",
              padding: "5px 16px",
              borderRadius: 6,
              fontWeight: 500,
              fontSize: 16
            }}>
              {productid.stock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <div style={{ margin: "28px 0 16px 0" }}>
            <div style={{ fontWeight: 500, fontSize: 20, color: "#e9eefb" }}>
              Offers and Discounts
            </div><div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 10 }}>
  <div
    style={{
      border: "1px solid #3b4154",
      borderRadius: 6,
      padding: "10px 19px",
      fontSize: 15,
      color: "#d8deeb",
      background: "none",
      width: "250px",
    }}
  >
    <p>No Cost Emi on Credit cards</p>
  </div>
  <div
    style={{
      border: "1px solid #3b4154",
      borderRadius: 6,
      padding: "10px 19px",
      fontSize: 15,
      color: "#d8deeb",
      background: "none",
      width: "250px",
    }}
  >
    <p>Paylater & Avail Cashback</p>
  </div>
</div>
</div>
        
          <button  style={{
            marginTop: 18,
            background: "green",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 20,
            fontWeight: 500,
            padding: "14px 0",
            width: 220,
            cursor: "pointer"
            }} onClick={()=>{dispatch(addtocart(productid))}}>
            Add to cart
          </button>
        </div>
      </div>
      <div>

    
      </div>

  
      <ul className="d-flex justify-content-around ps-5 pe-5 list-unstyled mt-5 ">
  {mani.map(spy => (
    <li
      key={spy}
      onClick={() => setdetails(spy)}
      style={{cursor: "pointer"}}
      className={
        spy === details
          ? "item_div bg-danger ps-3 pe-3"
          : "list_item"
      }
    >
      {spy}
    </li>
  ))}
</ul>
{details==="Overview"&&
<ProductOverview  product={productid}/>}
{details==="Review"&& <ProductReviews/>}
{details==="specification"&&<ProductSpecs product={productid}/>}




         

       <div className='mt-5'>
          <h4  className='text-center'>Related products</h4>

         < div className='d-grid grid-cols-4  mt-10'>
         

      {relatedProducts.map(item=><Card2 item={item}/>)}
      </div>
      </div>
    </div>
    

    


    
   
  )
}
