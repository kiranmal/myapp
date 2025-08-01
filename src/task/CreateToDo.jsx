import React from 'react'
import style from "./CreateTodo.module.css"
const CreateToDo = (props) => {

    let{todo,handleTodo,HandleSubmit} = props;
  return (
    <div className={style.createTodoWrapper}>
        <h1>To do App</h1>

        <form onSubmit={HandleSubmit}>

            <input type="text" value={todo} onChange={handleTodo}/>
            <button>Add Todo</button>
        </form>
    </div>
  )
}

export default CreateToDo