import axios from 'axios';
import React from 'react'

export const Curd = ({ title, id, delTodo, editTodo, todo }) => {

  const handledel = () => {
    delTodo(id)
  }
  const handleEdit = () => {
    editTodo(todo)
  }
  return (
    <>
      {/* console.log(id); */}
     <div className="flex mb-4 m-2 ">
      <div  className=" bg-blue-500 flex-shrink p-2 rounded-l-md border border-gray-300 focus:outline-none">{title}</div>
        <button onClick={handleEdit}   className="bg-green-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">edit</button>
        <button onClick={handledel}   className="bg-red-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">del</button>
      </div>
    
    </>
  )
}
