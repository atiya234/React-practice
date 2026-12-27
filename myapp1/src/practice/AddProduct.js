import React from 'react'

const AddProduct = () => {
const [products , setProducts] = useState({
    name:'',
    categoy:'',
    price:'',
    rating:''
})
const {name, category, price, rating} = products
const [error , setError] = useState('')
const changeData = (e) => {
    setProducts({...products, [e.target.name]: e.target.value})
}
const submitHandler = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:5000/products`, products)
    .then((res)=>{
        alert("Product added successfully")
        setProducts({
            name:'',
            category:'',
            price:'',
            rating:''
        })
        
    })
    .catch((error) =>{
            setError(error.message)
            console.log(error)
        })
}
  return (
  
  
    <div>
        <h3>Add Products</h3>
        {
            error && <p className='alert alert-danger'>{error}</p>
        }
        
        <form onSubmit= {submitHandler}>
        
            <input type="text" name="name" onChange={changeData}  value = {name}placeholder="Enter Product Name" className='form -control mb-3'/>
            <input type="text" name="category" onChange={changeData} value={category} placeholder="enter a product category" className='from-control mb-3'/>
            <input type="text" name="price" onChange={changeData} value={price} placeholder="Enter product price" className="form-control mb-3"/>
            <input type="text" name="rating" onChange={changeData} value={rating} placeholder="Enter product rating" className='form-control mb-3'/>
            <input type="submit" value= "Add Product" className='form-control mb-3 btn btn-primary'/>
        </form>


    </div>
  )
}

export default AddProduct