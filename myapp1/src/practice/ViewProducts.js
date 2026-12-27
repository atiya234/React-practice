import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

const ViewProducts = () => {
const [products , setProducts] = useState([])
const [editProductData , setEditProductData] = useState({
    id:'',
    name:'',
    category:'',
    price:'',
    rating:''
})
useEffect(()=>{
    axios.get(`http://localhost:5000/products`)
    .then((res)=>{
        setProducts(res.data);
    })
    .catch((error)=>{
        console.log(error)
    })
},[])
const deleteProduct = (pid) => {
    axios.delete(`http://localhost:5000/products/${pid}`)
    .then((res)=>{
        alert("Product deleted Successfully")
        setProducts(products.filter((product)=> product.id !== pid))
    })
    .catch((error)=>{
        console.log(error)
    })
}
const editProduct = (pid) => {

     
    axios.get(`http://localhost:5000/products/${pid}`)
    .then((res)=>{
        setEditProductData(res.data)
    })
    .catch((error)=>{
        console.log(error)
    })
}
const changeData = (e) => {
    setEditProductData({...editProductData, [e.target.name]: e.target.value})
}
const submitHandler = (e) =>{
    axios.put(`http://localhost:5000/products/${editProductData.id}`, editProductData)
    .then((res)=>{
        alert("Product Edited Successfully")
       setProducts({
        id:'',
        name:'',    
    category:'',
    price:'',
    rating:''
       })
    }

    )
    .catch((error)=>{
        console.log(error)
    })
  return (
    
    <div>
      
        <h4>View Products</h4>
        
        <table>
            <thead>
                <tr>
                    <th>Product Name</th>
                    <th>Product Category</th>
                    <th>Product Price</th>
                    <th>Product Rating</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map((product, index)=>{
                        return(
                            <tr  key={index}>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>{product.price}</td>
                                <td>{product.rating}</td>
                                <td>
                                    <button  onClick = {()=>deleteProduct(product.id)}className='btn btn-danger'>Delete</button>
                                </td>
                                <td>
                                    <button data-bs-target = "#editModal" data-bs-toggle="modal" onClick = {()=>editProduct(product.id)}className='btn btn-primary'>Edit</button>
                                </td>

                                
                            </tr>
                            
                        )
                    })
                }
            </tbody>
        </table>
        <div className = "modal fade" id = "editModal">
            <div classame= "modal-dialog">
                <div className = "modal-content">
                    <div className = "modal-header">
                        <h3>Edit Modal</h3>
                    </div>
                    <div className = "modal-body">
                        <form onSubmit = {submitHandler}>
                            <input type = "text" onChange = {changeData} name="name" value= {name} placeholder= "Product Name" className='form-control mb-3'/>
                            <input type = "text" onChange = {changeData} name="category" value= {category} placeholder= "Product Category" className='form-control mb-3'/>
                            <input type = "text"onChange = {changeData}  name="price" value= {price} placeholder= "Product Price" className='form-control mb-3'/>
                            <input type = "text" onChange = {changeData} name="rating" value= {rating} placeholder= "Product Rating" className='form-control mb-3'/>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
                    
 

export default ViewProducts