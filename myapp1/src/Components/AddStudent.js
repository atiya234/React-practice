import React, { Component } from 'react'
import axios from 'axios'

export default class AddStudent extends Component {
    constructor(){
        super();
       this.state = {
        
          name:"",
          email:"",
          phone:"",
          course:"",
          city:""

        
       }
    }
    changeData = ((e)=>{
      console.log(e.target.name, e.target.value)
      this.setState({
        [e.target.name] : e.target.value
      })

    })

    submitHandler=((e)=>{
      e.preventDefault();
      axios.post('http://localhost:5000/students', this.state)
      .then((res)=>{
        alert("Student Data added successfully")
        this.setState({
          name:'',
          email:'',
          phone:'',
          course:'',
          city:''
        })
      })
      .catch((error)=>{
        console.log(error)
      })
    })


  render() {
    return (
      <div className='conatiner p-5'>
        <h2>Add Students</h2>
        <form onSubmit={this.submitHandler}>
            <input type="text" value={this.state.name} onChange={this.changeData} name="name" placeholder="Student Name" className='form-control mb-3'/>
            <input type="text" value = {this.state.email} onChange={this.changeData} name="email" placeholder="email" className='form-control mb-3'/>
            <input type="text" value={this.state.phone} onChange={this.changeData} name="phone" placeholder="phone" className='form-control mb-3'/>
            <input type="text" value={this.state.course} onChange={this.changeData}name="course" placeholder="Course" className='form-control mb-3'/>
            <input type="text" value={this.state.city} onChange={this.changeData} name="city" placeholder="city" className='form-control mb-3'/>
            <input type="submit" className='form-control mb-3'/>
        </form>
      </div>
    )
  }
}
