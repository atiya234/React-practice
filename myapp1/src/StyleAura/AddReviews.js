import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const AddReviews = ({productId}) => {
const [review , setReview] = useState({productId : productId, name:'', rating:'', comment:'' })

const changeData = ((e)=>{
    console.log(e.target.name, e.target.value)
    setReview({...review, [e.target.name]: e.target.value})
})
const submitHandler = ((e)=>{
    e.preventDefault();
    axios.post(`http://localhost:5000/reviews`, review)
    .then((res)=>{
        alert("Review added successfully")
        setReview({
            productId: productId,
            name:'',
            rating:'',
            comment:''

        })
})
.catch((error)=>{
    console.log(error)
})
})
  return (
    <div>
        <form onSubmit={submitHandler}>
            <input type="productId" disabled value={productId} placeholder="Product Id" className='form-control mb-3'/>
            <input type="text"   name="name"  value = {review.name} onChange={changeData} placeholder="Your Name" className='form-control mb-3'/>
            <input type="text" name="rating"  value = {review.rating} onChange={changeData} placeholder="Rating"  className='form-control mb-3'/>
            <input type="text" name="comment" value={review.comment}  onChange={changeData} placeholder="comment" className='form-control mb-3'/>
            <input type='submit'  className='form-control btn btn-primary mb-3'/> 
            </form>
    </div>
  )
}

export default AddReviews