import React from 'react'
import { useState } from 'react'

const Todo = () => {
const [todo , setTodo] = useState('')
const [todos, setTodos] = useState([])

const addTodo = () => {
    if(!todo.trim()) return;
}

const newTodo = {
    id:Date.now(),
    title:todo
};

setTodos([...todos, newTodo]);
setTodo("")

const deleteTodo = (id) => {
    setTodos(todos.filter((item)=> item.id != id))
}


  return (
    <div>
        <input type="text" value={todo} onChange={(e)=>setTodo(e.target.value)} placeholder="add todo" />
        <button onClick={addTodo}>Add Todo</button>

        {
            todos.map((item)=>(
                <div key={item.id}>
                    <h1>{todo.title}</h1>
                    <button onClick={()=>deleteTodo(item.id)}>Delete Todo</button>

                </div>
            ))
        }
    </div>
  )
}

export default Todo