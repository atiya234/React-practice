import React, { useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import Welcome from './Welcome'
import { loginData } from '../../App'



const Dashboard = () => {
const [login , setLogin] = useContext(loginData)
const navigate = useNavigate()
useEffect(()=>{
    if (!login){
        navigate('/login')

    }
})


  return (
    <section className='container p-5'>
        <div className='row'>
            <div className='col-lg-3 col-md-6'>
                <h3 className='text-center'>Admin Dashboard</h3>
                <aside>
                    <Link to="AddProduct">
                    <button>Add Product</button>
                    </Link>
                    <Link to="ViewProduct">
                    <button>View Product</button>
                    </Link>
                    <Link to="AddCategory">
                    <button>Add Category</button>
                    </Link>
                    <Link to="ViewCategory">
                    <button>View Category</button>
                    </Link>
                    
                    <button onClick={()=>setLogin(false)}>Logout</button>
                    
                </aside>
            </div>
            <div className='col-md-9 p-4'>
                <Outlet />
                <Welcome />
            </div>

        </div>
    </section>
  )
}

export default Dashboard