// import React from 'react'
// import { useState, useEffect } from 'react'
// import axios from 'axios'

// const prodcts = () => {
// const [products , setProducts] = useState([])
// const [error , setError] = useState('')
// const [search , setSearch] = useState('')
// useEffect(()=>{
//     axios.get('https://fakestoreapi.com/products')
//     .then((res)=>{
//        if (products === 'all'){
//         setProducts(res.data)
//        } else{
//         const filteredProducts = res.data.filter((product) => product.title.toLowercase() .include(search.toLowerCase() ))
//        }
//     })
//     .catch((error)=>{
//         console.log(error)
//     })
// })
//   return (
//   <div className='card-header'>
//     {
//         error && <div className='alert alert-danger'>{error}
//         </div>
//     }
//     <h2>All products</h2>

//     {/* Search products */}
//     <input type="text" placeholder="Search Products..." value={search} onChange={(e) => setSearch(e.target.value)}/>
//     {
//         filteredProducts.map((product , index)=>{
//             return (
//                 <div className='card-body' key={product.index}>
//                      <img src={product.image} alt={product.title}/>
//                     <p>{product.title}</p>
//                     <p>{product.price}</p>
//                     <p>{product.category}</p>
//                     </div>
//             )
//         })
//     }
    
//   </div>
//   )
// }

// export default prodcts
// 
import React from 'react'

const prodcts = () => {
const [products , setProducts] = useState('all')

useEffect(()=>{
    axios,get('https://fakestoreapi.com/products')
    .then((res)=>{
        if(products === 'all'){
            setProducts(res.data)
        } else{
            const filteredProduts = res.data.filter((product) => product.category === products)
            setProducts(filteredProduts)
        }
    })
})
  return (
    <div>
        <h3>All Products</h3>
        <select value={products} onChange = {(e) => setProducts(e.target.value)}>
            <option value="all">All Products</option>
            <option value="women's fashion">Women's fashion</option>
            <option vaue = "Men's" fashion>Men's fashion</option>
            <option value="jwelery">Jwelery</option>
            
        </select>
   </div>
  )
}

export default prodcts