import { useRef } from "react"

const UnControlledForms = () => {

    let emailRef = useRef("")
    let passwordRef = useRef("")

    const handleSubmit = () =>{
        e.preventDefault;
        let user ={
            email : emailRef.current.value,
            password : passwordRef.current.value,
        }
        console.log(user);
      
        
        
    }
  return (
    <div>
        <h1>Uncontrolled Forms</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Email' />
             <br/>
            <input type="text" placeholder='password' ref ={emailRef} /> <br/>
           <button type='submit' ref={passwordRef}>Submit</button>
        </form>
    </div>
  )
}

export default UnControlledForms