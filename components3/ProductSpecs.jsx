import React from 'react'
// import { useParams } from 'react-router-dom'
// import Products from '../products/Productsdata'

export default function ProductSpecs({product}) {
  // const { id } = useParams()
  // const product = Products.find(p => p.id == id)
  // if (!product) return <p>No product found</p>
  // console.log(product);

  return (
   <div>
    <table >
  <tbody>
    <tr>
     
      <td  >Brand</td>
      <td >{product.brand}</td>
    </tr>
    <tr>
      <td  >Model</td>
      <td>{product.title}</td>
    </tr>
    <tr>
      <td >Generic Name</td>
      <td>{product.category}</td>
    </tr>
    <tr>
      <td>Headphone Type</td>
      <td >{product.type}</td>
    </tr>
    <tr>
      <td >Connectivity</td>
      <td>{product.connectivity}</td>
    </tr>
    <tr>
      <td  >Microphone</td>
      <td>Yes</td>
    </tr>
  </tbody>
</table>

  
   
  
 

   </div>
  )
}
