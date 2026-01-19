import React from 'react'
import { Curd } from './Curd'

export const MainSection = ({todo,delTodo,editTodo}) => {
  return (
    <>
        {todo.map((item)=>{
            return <Curd key={item._id} title={item.title} id={item._id} delTodo={delTodo} editTodo={editTodo} todo={item}/>
        })}
    </>
  )
}
