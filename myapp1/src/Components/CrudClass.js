import React, { Component } from 'react'
import axios from 'axios'

export default class CrudClass extends Component {
    constructor(){
        super();
        this.state = {
            users:[]
        }
    }
    componentDidMount = () => {
        axios.get(`https://dummyjson.com/users`)
        .then((res)=>{
            this.setState({
                users:res.data.users
            })
        })
        .catch((error)=>{
            console.log(error)
        })
    }
  render() {
    return (
      <div className="container p-5">
        <h2>users Data: {this.state.users.length}</h2>
        <table className='table table-bordered'>
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Gender</th>
                </tr>
            </thead>
            <tbody>

                {
                    this.state.users.map((user , index)=>{
                        return(
                            <tr key={index}>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>{user.gender}</td>
                            </tr>
                        )

                    })
                }
            </tbody>
        </table>
      </div>
    )
  }
}
