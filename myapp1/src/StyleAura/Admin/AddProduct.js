import React from 'react'
import axios from 'axios'
import { useState } from 'react'


function AddProduct() {
const [product , setProduct] = useState ({
    name:'',
    category:'',
    price:'',
    rating:'',
    description:'',
    image:'',

});
const changeData = (e) =>{
    console.log(e.target.name , e.target.value)
   setProduct({...product,
    [e.target.name]: e.target.value
   })
}
const submitHandler = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:5000/products`, product)
    .then((res)=>{
        alert("Product added successfully")
        setProduct({
            name:'',
            category:'',
            price:'',
            rating:'',
            description:'',
            image:''
        })
    })
    .catch((error)=>{
        console.log(error)
    })
}
  return (
   <section className='container p-5'>
    <h3 className='text-center'>Add Product</h3>
    <div>
        <form onSubmit={submitHandler}>
            <input  type="text" name="name" value={product.name} onChange={changeData} placeholder="product Name" className='form-control mb-3'/>
            <input type="text" name="category" value={product.category} onChange={changeData} placeholder="product Category" className='form-control mb-3'/>
            <input type="text" name="price"  value={product.price} onChange={changeData} placeholder="product Price" className='form-control mb-3'/>
            <input type="text" name="rating" value={product.rating} onChange={changeData} placeholder="product Rating" className='form-control mb-3'/>
            <input type="text" name="description" value={product.description} onChange={changeData} placeholder="product Description" className='form-control mb-3'/>
            <input type="text" name="image" value={product.image} onChange={changeData} placeholder="product Image" className='form-control mb-3'/>
            <input type="submit"value={'submit'} className='form-control mb-3 btn btn-success'/>

        </form>
    </div>

   </section>
  )
}

export default AddProduct