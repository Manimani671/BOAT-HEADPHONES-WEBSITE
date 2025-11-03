import React from 'react'
import { useParams } from 'react-router-dom'
import Products from '../products/Productsdata'

export default function ProductReviews() {
  const { id } = useParams()
  const product = Products.find(p => p.id == id)
  if (!product) return <p>No product found</p>

  const reviews = product.reviews || [
   {
        id: 1,
        name: "Atharva Kumar",
        date: "4 Aug 2022",
        review: "Sound is awesome and as I expected, love it.",
        rateCount: 5,
    },
    {
        id: 2,
        name: "Ritika Sen",
        date: "15 July 2022",
        review: "Very good and awesome product",
        rateCount: 5,
    },
    {
        id: 3,
        name: "Bhavesh Joshi",
        date: "10 June 2022",
        review: "Super amazing product !!!",
        rateCount: 4,
    },
    {
        id: 4,
        name: "Anandi Gupta",
        date: "6 May 2022",
        review: "Great NC, sound is a bit flat",
        rateCount: 4,
    },
    {
        id: 5,
        name: "Arif Khan",
        date: "27 April 2022",
        review: "Very good but still has flaws!",
        rateCount: 3,
    },
  ]

  return (
    <div style={{ padding: 16 }}>
      <h4>Reviews</h4>
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to review this product.</p>
      ) : (
        reviews.map(r => (
          <div key={r.id} style={{ borderBottom: '1px solid #000000ff', padding: 12 }}>
            <strong style={{ color: '#000000ff' }}>{r.name}</strong> — 
            <p style={{ marginTop: 6 }}>{r.date}</p>
            <p style={{ marginTop: 6 }}>{r.review}</p>
            <span style={{ color: '#ffd700' }}>{'★'.repeat(r.rateCount)}</span>
          </div>
        ))
      )}
    </div>
  )
}
