import {useState} from "react";

const StatesInFBC = () =>{

    let [state,setState]=useState();
    const handleState = ()  =>{
       setState("Bye World")
    }

    return(
        <div>
            <h1>Learn State in FBC{state}</h1>
            <button onClick={handleState}>update state</button>
        </div>
    )
}
export default StatesInFBC;