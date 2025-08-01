import React, { Component } from 'react'


export default class LifeCycleInCBC extends Component {

    state = {count : 0};

    componentDidMount(){
      this.intervalId=setInterval(() =>{
        console.log("API CALL");
      },2000);

      console.log("Mounted");
      
    }
    componentDidUpdate(){
      console.log("Updated");
      
    }
    componentWillUnmount(){
      console.log("UnMounted");

      clearInterval(this.intervalId);
      
    }

    increment = () => this.setState({count: this.state.count+1})

    render(){
  return (
    <div>
      <h1>LifeCycleInCBC</h1>
    <h1>Count = {this.state.count}</h1>
    <button onClick={this.increment}>Update</button>
    </div>
  )
}
}

