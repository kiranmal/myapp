import { useContext } from "react";
import { myContextStore } from "./Context1";



const ChildB = () =>{
    let val = useContext(myContextStore)

    return (
        <h1>Hello ChildB {val}</h1>
    )
}
export default ChildB;