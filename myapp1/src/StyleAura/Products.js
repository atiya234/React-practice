import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const Products = () => {
  const[products , setProducts] = useState([])
  const [category , setCategory] = useState('all')
  useEffect(()=>{
    axios.get("http://localhost:5000/products")
   .then((res)=>{
    if(category === 'all'){
        setProducts(res.data)

    }else{
        const filteredProducts = res.data.filter((product) => product.category === category)
        setProducts(filteredProducts)
    }
    
    
   
   })
   .catch((error)=>{
    console.log(error)
   })
  },[category])
  console.log(category);
  
return (
   <div className="container product-section my-5">
    <h1>Shop Your Favorite Styles</h1>
    <h6>Whether you're looking for modern outfits, premium accessories, or elegant jewelry, StyleAura offers everything you need to express your personal style.</h6>
    <select value={category} onChange={(e)=>setCategory(e.target.value)}>
        <option value="all">All Products</option>
        <option value="Women">Women</option>
        <option value="Men's Fashion">Men's</option>
        <option value="All Accessories">All Accessories</option>
           
    </select>
    <div className="row">
        {
            products.map((product, index)=>{
                return(
                    <div className="col-md-4 mb-4" key={index}>
                        <div className="card h-100">
                            <img src={product.image} className="card-img-top" alt={product.name} />
                            <div className="card-body">
                                <h5 className="card-title">{product.name}</h5>
                                <p className="card-text">Category : {product.category}</p>
                                <p className="card-text">Price : ₹{product.price}</p>
                                <p className="card-text">Description: {product.description}</p>
                            </div>
                            <div className="card-footer">
                                <Link to={`/Productdetails/${product.id}`}>
                                <button className="btn btn-checkout">Product Detail</button>
                                </Link>
                                </div>
                                </div>
                        </div>
                )

            })
        }
    </div>
   </div>
    
    
  )
}

export default Products