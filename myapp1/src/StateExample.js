import React, { Component } from 'react'

export default class StateExample extends Component {
    constructor(){
        super()
        this.state = {
            count: 0
        };
    }
    increment = () => {
        this.setState({
            count: this.state.count + 1
        })
    }
    decrement = () => {
        this.setState({
            count: this.state.count -1
        })
    }
    reset = () => {
        this.setState({
            count : 0
        })
    }
  render() {
    return (
      <div className='container p-5'>
        <h3>Counter: {this.state.count}</h3>
        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button>
        <button onClick={this.reset}>Reset</button>

      </div>
    )
  }
}
