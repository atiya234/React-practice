import React, { createContext } from 'react'
import Comp3 from './Comp3'
import { useState } from 'react'
 

export const userData = createContext()
const MainComp = () => {
    const [count , setCount] = useState(0)
  return (
    <div className='container p-5'>
        <userData.Provider value={[count , setCount]}>
            <p>Main Component</p>
        <h3>Counter : {count}</h3>
        <button onClick={()=>setCount(count + 1)} className='btn btn-primary'>Increment</button>
        <Comp3 />
        </userData.Provider>
    </div>
  )
}

export default MainComp