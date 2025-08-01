import React, { useState } from 'react'

const ControlledForm2 = () => {

    const[signUpUser,setSignUpUser]=useState({
        username:"",
        email:"",
        password:"",
    })

    const handleChange =(e) =>{

        let {name,value} = e.target;
        // console.log({[name]:value});

        setSignUpUser({...signUpUser,[name]:value});
        

    }


    const handleSubmit=(e) =>{
        e.preventDefault()
        console.log(signUpUser);

    }
  return (
    <div>
        <h1>ControlledForm2</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" id="username" name="username" placeholder="Username" value={signUpUser.username} onChange={handleChange}/> <br/>
            <input type="text" id="email" name="email" placeholder="Email" value={signUpUser.email} onChange={handleChange}/> <br/>
            <input type="text" id="password" name="password" placeholder="password" value={signUpUser.password} onChange={handleChange} /> <br/>
            <br/>
            <br />
            <button>Submit</button>
        </form>
    </div>
  )
}

export default ControlledForm2