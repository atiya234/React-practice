import React from 'react'
import { useState } from 'react'


const login = () => {
const [isLoggedIn , setIsLoggedIn] = useState(false)
  return (
    <div>
        {isLoggedIn ? <h1>Welcome , User</h1>: <h1>Please LogIn</h1>}
        <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>
         {isLoggedIn ? "Log Out" : "Log In"}
        </button>
    </div>
  )
}

export default login