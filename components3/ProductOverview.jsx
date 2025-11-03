import React from 'react'
// import { useParams } from 'react-router-dom'
// import Products from '../products/Productsdata'

export default function ProductOverview({product}) {
  // const { id } = useParams()
  // const product = Products.find(p => p.id == id)
  // if (!product) return <p>No product found</p>
  return (
    <div style={{ padding: 20 }}>

      <h4 className='text-danger'>{product.title}{product.info}Headphones provides with fabulous sound quality</h4>
     <li className="mt-4 ml-5"> Sound Tuned to Perfection</li> 
     <li className='mt-2 ml-5'>
       Comfortable to Wear
     </li>
<li className='mt-2 mb-2 ml-5'> Long Hours Playback Time</li>

   <p> <h5 className='text-danger'>{product.title}{product.info}</h5> NC Headphones which offers you with fabulous music experience by providing you with awesome sound quality that you can never move on from. Enjoy perfect flexibility and mobility with amazing musical quality with these Headphones giving you a truly awesome audio experience. It blends with exceptional sound quality and a range of smart features for an unrivalled listening experience</p>





      <p style={{ color: '#e9eefb' }}>{product.info}</p>
      {product.subtitle && <p style={{ color: '#888' }}>{product.subtitle}</p>}
    </div>
  )
}
