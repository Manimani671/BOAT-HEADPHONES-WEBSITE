import React from 'react'
import {  useDispatch, useSelector} from "react-redux"
import {addtocart} from "../products/Product.slice"
import {removefromcart} from "../products/Product.slice"
import { FaTrashAlt } from "react-icons/fa";
import { delatefromcart } from '../products/Product.slice';

import { SiBigcartel } from "react-icons/si";





export default function Cart() {
  function formatCurrency(amount) {
    if (isNaN(amount)) return "";
    return `₹${Number(amount).toLocaleString("en-IN")}`;
  }
   
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cartitems.cartdata);
  
  
  const cartTotals = cart.reduce((totals, item) => {
    totals.totalOriginalPrice += item.originalPrice * item.quantity;
    totals.totalFinalPrice += item.finalPrice * item.quantity;
    totals.totalItems += item.quantity;
    return totals;
  }, {
    totalOriginalPrice: 0,
    totalFinalPrice: 0,
    totalItems: 0
  });
  

  const totalDiscount = cartTotals.totalOriginalPrice - cartTotals.totalFinalPrice;
    
  return (
    <div className="container py-4">
      {cart.length === 0 ? (
        <div className="text-center py-5 text-danger">
          <h2>Your cart is empty</h2>
        
        <div className='d-flex justify-center  color-danger'>  <SiBigcartel   size={400} color='red'/></div>
         <p className="text-danger mt-3">Add some products to your cart to see them here!</p> 
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            {cart.map((item) => (
            <div className="card d-flex flex-row bg-dark mb-2 text-white h-auto" key={item.id}>
              <div className="delete-icon p-3" onClick={() => dispatch(delatefromcart(item))}>
                <FaTrashAlt />
              </div>
              <div className="w-25 align-content-center d-flex justify-content-center align-items-center">
                <img src={item.images[0]} className="card-img-top" alt={item.title} 
                     style={{width: '100%', maxHeight: '300px', objectFit: 'contain'}} />
              </div>
              <div className="card-body w-75">
                <p>{item.title}</p>
                <p className="card-text">
                  {formatCurrency(item.finalPrice)}
                  <del className="ms-2 text">
                    {formatCurrency(item.originalPrice)}
                  </del>
                </p>
                <div className="d-flex border border-secondary" style={{width: '120px'}}>
                  <button className="btn btn-secondary btn-sm w-25" onClick={() => dispatch(removefromcart(item))}>-</button>
                  <div className="flex-grow-1 text-center text-danger d-flex align-items-center justify-content-center">
                    {item.quantity}
                  </div>
                  <button className="btn btn-secondary btn-sm w-25" onClick={() => dispatch(addtocart(item))}>+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-lg-4">
          <div className="card bg-dark text-white p-4">
            <h5 className="mb-4">Order Summary ({cartTotals.totalItems} items)</h5>
            
            <div className="d-flex justify-content-between mb-2">
              <span className="text">Original Price</span>
              <span>{formatCurrency(cartTotals.totalOriginalPrice)}</span>
            </div>
            
            <div className="d-flex justify-content-between mb-2">
              <span className="text">Discount</span>
              <span className="text-success">-{formatCurrency(totalDiscount)}</span>
            </div>
            
            <div className="d-flex justify-content-between mb-2">
              <span className="text">Delivery</span>
              <span className="text-success">Free</span>
            </div>
            
            <hr className="my-4" />
            
            <div className="d-flex justify-content-between mb-4">
              <h6>Total Price</h6>
              <h6>{formatCurrency(cartTotals.totalFinalPrice)}</h6>
            </div>
            
            <button className="btn btn-danger w-100">
              Checkout
            </button>
          </div>
        </div>
      </div>
      )}
        </div>
      









  )
}
