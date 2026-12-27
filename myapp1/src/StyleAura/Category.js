import React from 'react'
import { Link } from 'react-router';


const Category = () => {
    const categories = [

        {
            id: 1,
            title: "Women's Fashion",
            description: "Explore elegant dresses, trendy outfits, and stylish accessories.",
            image: "https://i.pinimg.com/736x/82/f3/b5/82f3b51c322a1a4cea1806cda124f452.jpg"
        },
        {
            id: 2,
            title: "Men's Fashion",
            description: "Discover modern shirts, jackets, jeans, and casual wear.",
            image: "https://i.pinimg.com/736x/c8/7b/0e/c87b0e0bde8b3f3e4f78618b4ac6b0cc.jpg"
        },
        {
            id: 3,
            title: "Jewelry Collection",
            description: "Add elegance with beautiful necklaces, rings, earrings, and bracelets.",
            image: "https://i.pinimg.com/736x/f1/11/a3/f111a343d90d11f2217af1b02df5099d.jpg"
        }
    ];





    return (

        <div className="container cat-section my-5">
            <div className="text-center mb-5">
                <h1 className="category-heading">
                    Explore Our Categories
                </h1>
                <p className="category-subheading">Discover fashion collections thoughtfully curated to match your style.
                    From elegant women's wear and modern men's fashion to timeless jewelry,
                    find everything you need in one place.</p>
            </div>
            <div className="row">
                {
                    categories.map((c, index) => {
                        return (
                            <div className="col-md-4 mb-4" key={index}>
                                <div className="card h-100">
                                    <img src={c.image} className="card-img-top" alt={c.title} />
                                    <div className="card-body">
                                        <h5 className="card-title">{c.title}</h5>
                                        <p className="card-text">{c.description}</p>

                                    </div>
                                    <div className="card-footer">
                                        <Link to={'/products'}>
                                        <button className="btn btn-primary">View Products</button>
                                        </Link>
                                    </div>
                                </div>


                            </div>
                        );
                    })
                }
            </div>
        </div>
    )
}





export default Category