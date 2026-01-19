import React, { useEffect, useState } from 'react'
import { Header } from '../component/Header'
import { MainSection } from '../component/MainSection'
import { Footer } from '../component/Footer'
import axios from 'axios'
import DeleteModal from '../component/DeleteModal'
import UpdateModal from '../component/UpdateModal'

export const Home = () => {
    const [title, setTitle] = useState("")
    const [todo, setTodo] = useState([])
    const [flag, setFlag] = useState(false)


    const [showDelModel, setShowDelModel] = useState(false)
    const [todoToDelete, setTodoToDelete] = useState(null)

    const [showEditModel, setShowEditModel] = useState(false)
    const [todoToEdit, setTodoToEdit] = useState(null)

    // delete 
    const cancelDelete = () => {
        setShowDelModel(false)
        setTodoToDelete(null)
    }
    const handleDeleteClick = (id) => {
        setTodoToDelete(id)
        setShowDelModel(true)
    }
    const delTodo = async () => {
        try {
            // const id={"_id":todoToDelete}
            setFlag(false)
            // console.log(todoToDelete);

            const res = await axios.delete(`http://localhost:8001/todo/delete/${todoToDelete}`)
            // console.log(res);
            alert("delet successfuly")
            setShowDelModel(false)
            setTodoToDelete(null)
            setFlag(true)

        } catch (error) {
            console.log(error);

        }
    }


    // edit 
    const handleEditClick = (todo) => {
        setTodoToEdit(todo)
        setShowEditModel(true)
    }
    const cancelEdit = () => {
        setShowEditModel(false)
        setTodoToEdit(null)
    }

    const confirmEdit = async (newText) => {
        try {
            // const id={"_id":todoToDelete}
            setFlag(false)
            // console.log(todoToEdit._id);
            const data = { "title": newText }
            const res = await axios.put(`http://localhost:8001/todo/update/${todoToEdit._id}`, data)
            // console.log(res);
            alert("update successfuly")
            setShowEditModel(false)
            setTodoToEdit(null)
            setFlag(true)

        } catch (error) {
            console.log(error);

        }
    }

    const getAll = async () => {
        try {
            const res = await axios.get(`http://localhost:8001/todo/getAll`)
            // console.log(res.data.data);
            setTodo(res.data.data)
        } catch (error) {
            console.log(error);

        }

    }
    const createTodo = async (title) => {
        const data = { "title": title }
        setFlag(false)
        const res = await axios.post(`http://localhost:8001/todo/create`, data)
        // console.log(res.data);

        setFlag(true)
        setTitle("")


    }


    useEffect(() => {
        getAll()
    }, [flag])
    return (
        <>
            <Header />
            <div className="flex mb-4 m-2">
                <input type="text" value={title} placeholder='enter text' onChange={(e) => setTitle(e.target.value)} className="flex-shrink p-2 rounded-l-md border border-gray-300 focus:outline-none" />
                <button onClick={() => createTodo(title)} className="bg-indigo-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">add</button>
            </div>
            <MainSection todo={todo} delTodo={handleDeleteClick} editTodo={handleEditClick} />
            <Footer />
            {showDelModel && (<DeleteModal onConfirm={delTodo} onCancel={cancelDelete} />)}
            {showEditModel && (<UpdateModal onConfirm={confirmEdit} onCancel={cancelEdit} currentText={todoToEdit.title} />)}


        </>
    )
}
