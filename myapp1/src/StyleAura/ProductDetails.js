import React from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import  axios from 'axios'
import { useEffect } from 'react'
import SendEnquiry from './SendEnquiry'
import AddReviews from './AddReviews'
import Review from './Review'

const ProductDetails = () => {
const [details , setDetails] = useState('')
const [product , setProduct] = useState({})
const {id} = useParams()
useEffect(()=>{
    axios.get(`http://localhost:5000/products/${id}`)
    .then((res)=>{
        setProduct(res.data)
    })
    .catch((error)=>{
        console.log(error)
    })
}, [id])


  return (
    <section className='container p-5'>
        <div className='row'>
            <div className='col-md-9 col-lg-6'>
                <h2>{product.name}</h2>
                <p><del className='text-danger'>₹ 2000</del> only limited offer  ₹ {product.price}/- only</p>
                <h4>{product.category}</h4>
                <h4>{'⭐'.repeat(Math.round(product.rating))}</h4>
                <p>{product.description}</p>
                <img src={product.image} alt='image' className='w-50 card-img-top'/>
            </div>
            <div className='col-md-9 col-lg-6'>
                <h4 className='text-center'>Love the look? 💕 Don't wait — order now!</h4>
                <AddReviews productId={id}/>
            </div>
           
        </div>
         <Review id={id}/>

    </section>
  )
}

export default ProductDetails