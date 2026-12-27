
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginData } from '../../App'




const AdminLogin = () => {
    const [login , setLogin] = useContext(loginData)

const [details , setDetails] = useState({
    email:'',
    password:''
})
const [error , setError] = useState('')
const navigate = useNavigate('')

const changeData = (e) =>{
    console.log(details)
    setDetails({
        ...details, [e.target.name]: e.target.value
    })
}
const submitHandler = (e) => {
const {email , password} = details
    e.preventDefault();
   if (email === "" && password === ""){
    setError('email and password is requried')
   } else {
    if (email === "admin@styleaura.com" && password === "admin@style"){
        setLogin(true)
       
        setError('')
        navigate('/dashboard');
    } else {
        setError("invalid credentails")
    }
   }
}
  return (
    <div className='conatiner p-5 shadow'>
        <h3>Admin Login</h3>
        {
            error && <div className='alert alert-danger'>{error}</div>
        }
        <form onSubmit={submitHandler}>
            <input type="email" onChange={changeData} name="email" value={details.email} placeholder="Email Address" className='form-control mb-3'/>
            <input type="password" onChange={changeData} name="password" value={details.password} placeholder="Password" className='form-control mb-3'/>
            <input type="submit" value={'login to dashboard'} className='form-control mb-3'/>
        </form>
    </div>
  )
}

export default AdminLogin