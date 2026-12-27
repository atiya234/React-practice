import React from 'react'
import axios from 'axios'
import { useEffect, useState } from 'react'

const Review = ({ id }) => {

  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    

    axios.get("http://localhost:5000/reviews")
      .then((res) => {

        console.log("All reviews:", res.data)
        console.log("Product ID:", id)

        const exist = res.data.filter(
          (r) => String(r.productId) === String(id)
        )

        console.log("Reviews for this product:", exist)

        setReviews(exist)

        if (exist.length === 0) {
          setError("Be the first to review")
        } else {
          setError("")
        }

      })
      .catch((error) => {
        console.log(error)
      })

  }, [id])


  return (
    <div className="mt-4">

      <h3>Customer Reviews</h3>

      {error && (
        <p className="text-muted">{error}</p>
      )}

      {
        reviews.map((r, index) => {

          return (
            <div
              key={index}
              className="card p-3 mb-3"
            >

              <h5>{r.name}</h5>

              <p>
                {'⭐'.repeat(Number(r.rating))}
              </p>

              <p>{r.comment}</p>

            </div>
          )

        })
      }

    </div>
  )
}

export default Review