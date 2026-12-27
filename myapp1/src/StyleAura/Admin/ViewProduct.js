import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { BsTrashFill } from "react-icons/bs";
import { FaPenToSquare } from "react-icons/fa6";

const ViewProduct = () => {
  const [products, setProducts] = useState([])
  const [product, setProduct] = useState({
    id: '',
    name: '',
    category: '',
    price: '',
    rating: '',
    description: '',
    image: ''

  })


  useEffect(() => {
    axios.get("http://localhost:5000/products")
      .then((res) => {
        setProducts(res.data)

      })
      .catch((error) => {
        console.log(error)
      })
  }, [])

  //Delete Product
  const deleteProduct = ((pid) => {
    axios.delete(`http://localhost:5000/products/${pid}`)
      .then((res) => {
        alert("product deleted successfully")
        setProducts(products.filter((product) => product.id !== pid))
      })
      .catch((error) => {
        console.log(error)
      })
  })

  //Get One Product
  const getOneProduct = ((id) => {
    axios.get(`http://localhost:5000/products/${id}`)
      .then((res) => {
        setProduct(res.data)
      })
      .catch((error) => {
        console.log(error)
      })
  })

  //Edit Product Details
  const changeData = (e) => {
    console.log(e.target.name, e.target.value)
    setProduct({ ...product, [e.target.name]: e.target.value })

  }

  //SubmitHandler
  const submitHandler = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/products/${product.id}`, product)
      .then((res) => {
        setProduct({
          id: '',
          name: '',
          category: '',
          price: '',
          rating: '',
          description: '',
          image: ''
        })
      })
      .catch((error) => {
        console.log(error)
      })

  }

  return (
    <section className='container p-5'>
      <div className='row'>
        <table className='table table-bordered'>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Product Category</th>
              <th>Product Price</th>
              <th>Product Rating</th>
              <th>Product Description</th>
              <th>Product Image</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              products.map((product, index) => {
                return (
                  <tr key={index}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{product.price}</td>
                    <td>{product.rating}</td>
                    <td>{product.description}</td>
                    <td><img src={product.image} alt={product.name} width="80" height="80" className="img-fluid rounded" /></td>
                    <td>
                      <button onClick={() => deleteProduct(product.id)} className="btn btn-danger">
                        <BsTrashFill className="me-auto" />
                      </button>
                      <button data-bs-toggle="modal" data-bs-target="#editModal" onClick={() => getOneProduct(product.id)} className='btn btn-primary'><FaPenToSquare /></button>
                    </td>


                  </tr>
                )


              })
            }
          </tbody>
        </table>

        <div className='modal fade' id="editModal">
          <div className='modal-dialog'>
            <div className='modal-content'>
              <div className='modal-header'>
                <h3>Update Product Details</h3>

              </div>
              <div className='modal-body'>
                <form onSubmit={submitHandler}>
                  <input type="text" onChange={changeData} value={product.name} name="name" placeholder="Product Name" className='form-control mb-3' />
                  <input type="text" onChange={changeData} value={product.category} name="category" placeholder="Product Category" className='form-control mb-3' />
                  <input type="text" onChange={changeData} value={product.price} name="price" placeholder="Product Price" className="form-control mb-3" />
                  <input type="text" onChange={changeData} value={product.rating} name="rating" placeholder="Product Rating" className='form-control mb-3' />
                  <input type="text" onChange={changeData} value={product.description} name="description" placeholder="Product Description" className='form-control mb-3' />
                  <input type="submit" value={'submit'} className='form-control mb-3 btn btn-primary' />
                  <input
                    type="text"
                    name="image"
                    value={product.image}
                    onChange={changeData}
                    placeholder="Product Image"
                    className="form-control mb-3"
                  />



                </form>

              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default ViewProduct