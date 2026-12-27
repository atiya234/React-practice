
import React from 'react'
import { useState } from 'react'

const requriment = () => {

const [count , setCount] = useState(9)
  return (
    <div>
      <h1>Couter: {count}</h1>
      <button onClick={setCount(count + 1)}>Increment</button>
      <button onClick={setCount(count - 1)}>Decrement</button>
      <button onClick={setCount(count(0))}>Reset</button>
    </div>
  )
}

export default requriment