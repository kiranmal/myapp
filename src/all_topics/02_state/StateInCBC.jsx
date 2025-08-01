import { Component } from "react";
class StateInCBC extends Component{
    state = {value:"Hello"};

    updateState = () => {
        this.setState({value:"Bye"})
    }

    render(){
        console.log(this);

    return(
        <div>
        <h1>State IN CBC {this.state.value}</h1>
        <button onClick={this.updateState}>update</button>
        </div>
    )
    
}
}
export default StateInCBC;