import React from 'react'
import { useState } from 'react'

const Forms = () => {
const [forms , setForms] = useState({
    name:'',
    email:'',
})

const changeData = (e) => {
    setForms({...forms, [e.target.name] : e.taget.value})
}

const submitHandler = (e) => {
    e.preventDefault();
    console.log(forms)

}
  return (
    <div>
        <h1>Form Data</h1>
        <form onSubmit= {submitHandler}>
            <input onChange={changeData}  name= "name" value = {forms.name} type="text" placeholder="Enter your name"/>
            <input onChange={changeData} name= "email"  value = {forms.email} type="text" placeholder="Enter a email address"/>
            <input type="submit" placeholder="Submit Form" />
        </form>
    </div>
  )
}

export default Forms