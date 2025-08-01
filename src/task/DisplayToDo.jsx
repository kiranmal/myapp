import React from 'react'

const DisplayToDo = (props) => {

    let {allTodos,handleDelete,handleUpdate} = props
  return (
    <div>
        {allTodos.length === 0 ? <h1>NO to do</h1>:
        (
            allTodos.map((todo) =>{
                return(
                    <div key={todo.id}>
                        <h3>{todo.text}</h3>
                        <button onClick={() =>{
                            handleUpdate(todo)
                        }}>update</button>
                        <button onClick={()=> handleDelete(todo)}>delete</button>
                    </div>
                )
            })
        )
        }
    </div>
  )
}

export default DisplayToDo