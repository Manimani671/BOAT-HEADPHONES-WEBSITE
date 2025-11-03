import React, { useContext } from "react";
import "/src/components/style.css"
import { useDispatch } from "react-redux";
import { addtocart } from '../products/Product.slice'
import { Mycontent } from "../mycontext/Mycontext";
import { useState } from "react";
import { Link } from "react-router-dom";



export default function Product() {
 
    const dispatch=useDispatch()
  const data1=useContext(Mycontent)
  const data=data1.filter(item=>item.tag==="featured-product")
  
const styles = {
  cardWrapper: {
    display: 'inline',
  },
  cardsContainer: {
    display: 'grid',
    gridTemplateColumns:'repeat(4,1fr)',
    gap: '1rem',
    padding: '1rem',
  },
  card: {
    width: '100%'
  },
  cardImgTop: {
    width: '50%',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
};
const [colors,setColors]=useState({});

 function formatCurrency(amount) {
    if (isNaN(amount)) return "";
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }













return(


  <div>
      <h3 className="text-center mt-3 text-white">Featured Products</h3>
       
      <div className="container my-5 ">
      
        <div className="card-container ">
          <div className="card-wrapper  d-grid grid-cols-5 slider-container">
            
            {data.map((item, index) => (
              <div
                key={item.id}
                className="card p-3 ps-5 me-2 bg-dark text-black "
                style={{ width: "14rem"  }}
              >
               
                <p className="opacity-75 mb-5 text-center" >{item.title}</p>
              <Link to={`/product/${item.id}`}>  <img
                  src={item.images[0]}
                  className="card-img-top w-75 mb-4"
                  alt={item.title}
                  style={styles.cardImgTop}
                /></Link>
                 <div className="text-center">
            <span role="img" aria-label="star" className='text-danger text-center'  >★★★★★</span>
            </div>
                <p className="ms-5 justify-center">
                 
                  {formatCurrency(item.finalPrice)}{" "}
                  <del>
                   
                    {formatCurrency(item.originalPrice)}
                  </del>
                </p>
                  <button
  className="btn w-100 hover "
  style={{
    backgroundColor: colors[item.id] ||"green",
    transition: "background-color 0.2s ease"
  }}
  onClick={() => {
    setColors(prev => ({
      ...prev,
      [item.id]: prev[item.id] === "green" ? "red" : "green"
    }));
    dispatch(addtocart(item));
  }}
>
  Add to cart
</button>
              </div>
            ))}
            
          </div>
          
        </div>
       
      </div>
      
    </div>
 
  
          )


    
        }