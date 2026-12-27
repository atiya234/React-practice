import React from 'react';
import {Link} from 'react-router-dom'

const Headers = () => {
  return (
    <nav className="navbar sticky-top navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/"><span>Style</span> Aura </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>
      <li className="nav-item">
        <Link className="nav-link" to="/category">Category</Link>
      </li>
        <li className="nav-item">
          <Link className="nav-link" to="/products">All Products</Link>
        </li>
        
        <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact</Link>
        </li>
       </ul>
    </div>
  </div>
</nav>
  )
}

export default Headers
