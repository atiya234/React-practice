import React, { Component } from 'react'

export default class SendEnquiry extends Component {
    constructor(){
        super();
        this.state = {
            name:'',
            email:'',
            phone:'',
            category:'',
            product:'',
            message:''
        }
    }

    changeData = (e) => {
        console.log(e.target.name, e.target.value);
        this.setState({
            [e.target.name]: e.target.value
        });
      
    }
    submitHandler = (e) => {
        const nameError = document.getElementById("nameError")
        const emailError = document.getElementById("emailError")
        const phoneError = document.getElementById("phoneError")
        const categoryError = document.getElementById("categoryError")
        const productError = document.getElementById("productError")
        
        const alphaExp = /^[A-Za-z]+$/;
        const emailExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneExp = /^[6-9]\d{9}$/;
       const categoryExp = /^[A-Za-z\s]+$/;
       const productExp = /^[A-Za-z\s]+$/;
        const {name, email, phone, category, product, message} = this.state;
        e.preventDefault();
        // Name Validation
        if (name === ""){
            document.getElementById("nameError").innerHTML = "Name is Mandatory";
                
        } else {
            if(name.match(alphaExp)){
                document.getElementById("nameError").innerHTML = "";
            } else {
                document.getElementById("nameError").innerHTML = "name should be alphabetic"
            }
        }
        //Email validation 
        if (email === ""){
            document.getElementById("emailError").innerHTML = "Plz enter te email";
        } else {
            if(email.match(emailExp)){
                document.getElementById("emailError").innerHTML = "";
            } else {
                document.getElementById("emailError").innerHTML = "Enter a valid email id"
            }
        }

        //Phone validation
        if (phone === ""){
            document.getElementById("phoneError").innerHTML = "phone number is requrid";
        } else {
            if (phone.match(phoneExp)){
                document.getElementById("phoneError").innerHTML = "";
            } else {
                document.getElementById("phoneError").innerHTML = "phone number is invalid"
            }
        }

        //Category validation
        if (category === ""){
            document.getElementById("categoryError").innerHTML = "select the category"
        } else {
           if (category.match(categoryExp)){
            document.getElementById("categoryError").innerHTML = ""

           } else {
            document.getElementById("categoryError").innerHTML = "No found";
           }
           
        }
        //Product validation

        if (product === ""){
            document.getElementById("productError").innerHTML = "select the product"
        } else {
            if (product.match(productExp)){
                document.getElementById("productError").innerHTML = ""
            } else {
                document.getElementById("productError").innerHTML = "Product not found"
            }
        }


        
        console.log(this.state)
    }
  render() {
    return (
      <div>
        <form onSubmit={this.submitHandler}>
            <input type="text" name="name"  onChange={this.changeData}placeholder="Enter your name" className="form-control mb-3"/>
            <span id="nameError" className="text-danger"></span>
            <input type="text"  name="email" onChange={this.changeData} placeholder="enter your email" className="form-control mb-3"/>
            <span id="emailError" className='text-danger'></span>
            <input type="text"name="phone" onChange={this.changeData} placeholder="enter your phone" className='form-control mb-3'/>
            <span id="phoneError" class="text-danger "></span>
            <input type="text" name="category"onChange={this.changeData} placeholder="select category" className="form-control mb-3"/>
            <span id="categoryError" className='text-danger'></span>
            <input type="text" name="product"onChange={this.changeData} placeholder="select product" className='form-control mb-3'/>
            <span id="productError" className='text-danger'></span>
            <input type="text" name="message"onChange={this.changeData} placeholder="Send us message" className='form-control mb-3'/>
            
            <input type='submit' className='form-control mb-3'/>
        </form>
      </div>
    )
  }
}
