// import React from 'react'
// import { useState } from 'react'

// const Password = () => {
// const [password , setPassword] = useState('')
// const [showPassword , setShowPassword] = useState(false)
//   return (
//     <div>
//        <input type={showPassword ? 'text' : 'password'}  value = {password} onChange = {(e)=>setPassword(e.target.value)}placeholder='Enter a password'/>
//        <button onClick={()=>setShowPassword(prev => !prev)}>
//         {showPassword ? 'hide' : 'show'}
//        </button>
//     </div>
//   )
// }

// export default Password
// 
// 
import React from 'react'
import { useState } from 'react'

// const Password = () => {
// const [password , setPassword] = useState('')
// const [showPassword , setShowPassword] = useState(false)
//   return (
//     <div>
//       <form>
//         <input type={showPassword ?  'text' : "password"} value = {password} placeholder="Enter your password" onChange={(e)=>setPassword(e.target.value)}/>
//         <button onClick={()=>setShowPassword(prev => !prev)}>
//           {showPassword ? 'Hide' : 'Show'}
//         </button>
//       </form>
//     </div>
//   )
// }

// export default Password
// 
// 
import React from 'react'

const Password = () => {
const [password , setPassword] = useState('')
const [showPassword , setShowPassword] = useState(false)
  return (
    <div>
      <input type={showPassword ? "text" : "password"} value = {password} onchange = {(e)=>setPassword(e.target.value)} placeholder = "enter youtr passwoword" />
      <button onClick={()=>setShowPassword(prev => !prev)}>
        {showPassword ? "hide" 
        : "show"}

      </button>
    </div>
  )
}

export default Password