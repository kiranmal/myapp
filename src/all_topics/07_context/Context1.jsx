import { createContext } from "react";

export const myContextStore = createContext();

const Context1 = () =>{
    return (
        <div>
        <h1>Hello Contex1</h1>
        <myContextStore.Provider>
           <ParentA/>
        </myContextStore.Provider>

        </div>
    )
}
export default Context1;