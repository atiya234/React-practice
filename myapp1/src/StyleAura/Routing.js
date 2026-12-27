import React from 'react'
import { Routes , Route } from 'react-router-dom';
import Category from './Category'
import Products from './Products'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import NoPage from './NoPage';
import AdminLogin from './Admin/AdminLogin';
import Dashboard from './Admin/Dashboard';
import AddProduct from './Admin/AddProduct';
import ViewProduct from './Admin/ViewProduct';
import AddCategory from './Admin/AddCategory';
import ViewCategory from './Admin/ViewCategory';
import ProductDetails from './ProductDetails';

const Routing = () => {
  return (
    <>

    <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About /> }/>
        <Route path='/category' element={<Category/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/productdetails/:id' element={<ProductDetails/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/login' element={<AdminLogin/>}/>

      <Route path='/dashboard' element={<Dashboard/>}>
        <Route path="AddProduct" element={<AddProduct/>}/>
        <Route path="ViewProduct" element={<ViewProduct/>}/>
        <Route path="AddCategory" element={<AddCategory/>}/>
        <Route path="ViewCategory" element={<ViewCategory/>}/>



        </Route>
        <Route path='*' element={<NoPage/>}/>
    </Routes>

    </>
  )
}

export default Routing