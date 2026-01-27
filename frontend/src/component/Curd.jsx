import React, { useState } from 'react'
import DeleteModal from './DeleteModal';
import { useNavigate } from 'react-router-dom';

export const Curd = ({ title, id }) => {
  const [showDelModel, setShowDelModel] = useState(false)
  const [todoId, setTodoId] = useState()
  const navigate = useNavigate()

  
  return (
    <>
      {/* console.log(id); */}
      <div className="flex mb-4 m-2 ">
        <div className=" bg-blue-500 flex-shrink p-2 rounded-l-md border border-gray-300 focus:outline-none">{title}</div>
        <button onClick={() => navigate(`/update/${id}`, { state: { title } })} className="bg-green-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">edit</button>
        <button onClick={() => { setShowDelModel(true) ; setTodoId(id)}} className="bg-red-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">del</button>
      </div>
      {showDelModel && <DeleteModal setShowDelModel={setShowDelModel} todoId={todoId}/>}
    </>
  )
}
