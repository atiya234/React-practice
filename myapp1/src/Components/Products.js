import React from 'react'

const products = () => {
const [product , setProduct] = useState('all')
const [filteredProducts , setFilteredProducts] = useState(products)
const products = [
    {id:1 , title:'shirt', category:'mens'},
    { id: 2, title: "Dress", category: "womens" },
    { id: 3, title: "Shoes", category: "kids" }
]


const handleChange = (e) => {
    const selectedCategory = e.target.value;
    
    setProduct(selectedCategory)

    if (selectedCategory === "all"){
        setFilteredProducts(products);
    }else{
        setFilteredProducts(
            selectedCategory.filter((item)=> item.id === selectedCategory
            ))
            
    }
}
  return (
    <div>
        <h1>All Products</h1>
        <select value={product} onChange={handleChange}>
            <option value="mens">mens</option>
            <option value="womens">womens</option>
            <option value="kids">kids</option>
            
        </select>

        {
            filteredProducts.map((item)=>{
                return (
                    <div key={item.id}>
                        <h2>{product.title}</h2>
                        
                    </div>
                )
            })
        }

    </div>
  )
}

export default products