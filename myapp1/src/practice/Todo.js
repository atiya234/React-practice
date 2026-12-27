// // // import React, { useState } from 'react'

// // // const Todo = () => {
// // //     const [todo , setTodo] = useState('')
// // //     const [todos , setTodos] = useState([])

// // //     const addTodo = (e) => {
// // //         e.preventDefault();
// // //         if (todo.trim() === "") return;
// // //         setTodos([...todos, todo]);
// // //         setTodo("");

// // //     }
// // //     const deleteTodo = (index) => {
// // //         setTodos(todos.filter((_,i) => i !== index));
// // //     }
// // //   return (
// // //     <div>
// // //         <h3>Todo</h3>
// // //         <form onSubmit={addTodo}>
// // //         <input type="text"  value= {todo} onChange = {(e) => setTodo(e.target.value)}placeholder="Enter a Todo"/>
// // //         <button>Add</button>
// // //         </form>
// // //         {
// // //             todos.map((item , index)=>(
// // //                 <div key={index}>
// // //                     <span>{item}</span>
// // //                     <button onClick={() => deleteTodo(index)}>deleteTodo</button>
// // //                 </div>
// // //             ))
// // //         }
// // //     </div>
// // //   )
// // // }

// // // export default Todo
// // import React from 'react'

// // const Todo = () => {
// // const [todo , setTodo] = useState('')
// // const [todos , setTodos] = useState([])
// // const submitHandler = (e) => {
// //     e.preventDefault();
// //     if (todo.trim === "") return;
// //     setTodos([...todos , todo])
//    setTodo("")
// // }
// // const deleteTodo = (index) => {
// //     setTodos(todos.filter((_, i)=> i !== index))
// // }



// //   return (
// //     <div>
// //         <h3>Add Todo</h3>
// //         <form onSubmit = {submitHandler}>
// //             <input  value = {todo} onChange = {(e) => setTodo(e.target.value)} type="text" placeholder = "Ennter a Todo" className = "form-control mb-3"/>
// //             <button>Add Todo</button>
// //             </form>
// //             {
// //                 todos.map((item , index)=>(
// //                     <div key={index}>
// //                         <span>{item}</span>
// //                         <button onClick={()=>deleteTodo(index)}>Delete todo</button>
// //                     </div>
// //                 ))
// //             }


// //     </div>
// //   )
// // }

// // export default Todo
// // 
// import React from 'react'

// const Todo = () => {
// const [todo , setTodo] = useState('')
//   return (
//     <div>
//         <form>
//             <input type="text" 
//         </form>

//    </div>
//   )
// }

// export default Todo