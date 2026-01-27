import React from 'react'
import { Curd } from './Curd'
import { useTodo } from './context/TodoContext'

export const MainSection = () => {  
  const {todo}=useTodo()
  // console.log(todo);
  
  return (
    <>
        {todo.map((item)=>{
            return <Curd key={item._id} title={item.title} id={item._id}/>
        })}
    </>
  )
}
