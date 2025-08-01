import React, { useEffect, useRef, useState } from 'react'

const LifeCycleInFBC = () => {


    const[count,setCount] =useState(0);
    const initialRender = useRef(true);

    useEffect(() => {

        con
        return ()=>{
            console.log("Component Unmounted");
        };
    },[]);


    useEffect(() =>{
        if(initialRender.current){
            initialRender.current = false;
            return;
        }
        console.log("mounted");
        
    },[])
  return (
    <div>
        <h1>LifeCycleInFBC</h1>
        <h2>Counter = {count}</h2>
        <button onClick={()=>setCount(count+1)}>Update</button>
        
        </div>
  )
}

export default LifeCycleInFBC