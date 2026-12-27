import React, { useContext } from 'react'
import { userData } from './MainComp'

const Comp3 = () => {
    const [count , setCount] = useContext(userData)
  return (
    <div className='container p-5'>
        <p>Component 3</p>
        <h3>Counter: {count}</h3>
        <button onClick={()=>setCount(count + 1 )} className='btn btn-danger'>Increment</button>
    </div>
  )
}

export default Comp3