import React, { Component } from 'react'
import axios from 'axios'

export default class ViewStudent extends Component {
    constructor() {
        super()
        this.state = {
            students: [],
            id:'',
            name:'',
            email:'',
            phone:'',
            course:'',
            city:''

            
        }
    }
    componentDidMount = () => {
        axios.get(`http://localhost:5000/students`)
            .then((res) => {
                this.setState({
                    students: res.data
                })
            })
            .catch((error) => {
                console.log(error)
            })

    }

    //Delete Method


    deleteStudent = (sid) => {
        axios.delete(`http://localhost:5000/students/${sid}`)
            .then((res) => {
                alert("Student deleted successfully")
                this.setState({
                    students: this.state.students.filter(
                        (student) => student.id !== sid
                    )

                });

            })
            .catch((error) => {
                console.log(error)
            })
    }

    //GetOneStudent

    getOneStudent = (sid) => {
        axios.get(`http://localhost:5000/students/${sid}`)
        .then((res)=>{
            console.log(res)
            this.setState({
                id:res.data.id,
                name:res.data.name,
                email:res.data.email,
                phone:res.data.phone,
                course:res.data.course,
                city:res.data.city

            })
        })
        .catch((error)=>{
            console.log(error)
        })
    }

    //Update Method

    changeData = (e) =>{
        console.log(e.target.name , e.target.value)
        this.setState({
            [e.target.name] : e.target.value
        })
    }

    //Submit Handler

    submitHandler = (e) =>{
        const {id, name, email, phone, course, city} = this.state
        e.preventDefault();
        axios.put(`http://localhost:5000/students/${id}`, {id, name, email, phone, course, city})
       .then(()=>{
        this.setState({
            name:'',
            email:'',
            phone:'',
            course:'',
            city:''
        })
        this.componentDidMount();
       })
       .catch((error)=>{
        console.log(error)
       })
      
    }




   
       
    render() {
       const {name, email, phone, course, city} = this.state
        return (
           
            <div className='container p-5'>
                <h2>Students : {this.state.students.length}</h2>
                <table className='table table-bordered'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Course</th>
                            <th>City</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            this.state.students.map((student, index) => {
                                return (
                                    <tr key={index}>
                                        <td>{student.name}</td>
                                        <td>{student.email}</td>
                                        <td>{student.phone}</td>
                                        <td>{student.course}</td>
                                        <td>{student.city}</td>
                                        <td>
                                            <button className="btn btn-danger me-3" onClick={() => { this.deleteStudent(student.id) }}>Delete</button>
                                            <button className='btn btn-primary' data-bs-toggle="modal" data-bs-target="#update" onClick={()=>{this.getOneStudent(student.id)}}>Edit</button>
                                            
                                        </td>
                                    </tr>
                                )

                            })
                        }
                    </tbody>
                </table>
                <div className='modal fade' id="update">
                    <div className='modal-dialog'>
                        <div className='modal-content'>
                            <div className='modal-header'>
                                <h2>Edit Student Data</h2>
                            </div>
                            <div className='modal-body'>
                                <form onSubmit={this.submitHandler}>
                                    <input type='text' name="name" value={name} onChange={this.changeData} placeholder="Student Name" className='form-control mb-3'/>
                                    <input type="text" name="email" value={email} onChange={this.changeData} placeholder="Student Email" className="form-control mb-3"/>
                                     <input type="text"  name="phone" value={phone} onChange={this.changeData} placeholder="Student phone" className="form-control mb-3"/>
                                      <input type="text" name="course" value={course}  onChange={this.changeData} placeholder="Student course" className="form-control mb-3"/>
                                       <input type="text" name="city" value={city} onChange={this.changeData} placeholder="Student city" className="form-control mb-3"/>
                                       <input type="submit" className='form-control mb-3'/>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>

                
            </div>
        )
    }
}
