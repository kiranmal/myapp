import React, { useState } from 'react'
import CreateToDo from './CreateToDo'
import DisplayToDo from './DisplayToDo'
import style from "./TodoWrapper.module.css"

const TodoWrapper = () => {

    const [todo,setTodo] =useState("");
    const [allTodos,setAllTodos] = useState([]);

    const handleTodo = (e) =>setTodo(e.target.value);

    const HandleSubmit = (e) =>{
        e.preventDefault()
        // console.log(todo);
        //create new obj
        let newTodo ={
            id:Date.now(),
            text:todo,
        };
        console.log(newTodo);

        setAllTodos([...allTodos,newTodo]);//store

        setTodo("");//clearning input
        
    };
    const HandleDelete =(todo) => {
      console.log("Delete",todo);

      let filteredTodo = allTodos.filter((ele) => {
        return ele.id !== todo.id
      })

      setAllTodos(filteredTodo);
      
    };

    const HandleUpdate =(todo) =>{
      let todoToUpdate=allTodos.find((ele) =>{
        return ele.id === todo.id;
      });
      setTodo(todoToUpdate.text);
      HandleDelete(todo);
    }
  return (
    <div id={style.todoWrapper}>

        <CreateToDo  todo={todo} handleTodo={handleTodo} HandleSubmit={HandleSubmit}/>
        <DisplayToDo allTodos={allTodos} handleDelete={HandleDelete} handleUpdate={HandleUpdate}/> 
    </div>
  )
}

export default TodoWrapper