/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const TodoContext = createContext()

export const TodoProvider = ({ children }) => {
    const [todo, setTodo] = useState([])
    const [text, setText] = useState("")
    const [flag, setFlag] = useState(false)

    const getAll = async () => {
        try {
            const res = await axios.get(`http://localhost:8001/todo/getAll`)
            // console.log(res.data.data)
            setTodo(res.data.data)

        } catch (error) {
            console.log("Data Not Found", error)
        }
    }

    const handleTodo = async (text) => {
        const data = {
            "title": text
        }
        try {
            setFlag(false)
            const res = await axios.post(`http://localhost:8001/todo/create`, data)
            // console.log(res)
            toast.success(res.data.message)
            setFlag(true)
            setText('')

        } catch (error) {
            console.log("Data Not Created", error)
            toast.error(error.response.data.errors || error.response.data.message)
            setText("")
        }
    }

    const deleteTodo = async (todoId) => {
        try {
            console.log(todoId)
            const res = await axios.delete(`http://localhost:8001/todo/delete/${todoId}`)
            // console.log(res)
            getAll()
            toast.success(res.data.message)
        } catch (error) {
            console.log(error.response.data.message)
            toast.error(error.response.data.message)
        }
    }

    const updateTodo = async (id, data) => {
        try {

            const res = await axios.put(`http://localhost:8001/todo/update/${id}`, {title:data})
            console.log("res", res);
            toast.success("Todo updated Successfully")
            getAll()

        } catch (error) {
            toast.error(error.response?.data?.message || "Error updating")
        }
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getAll()
    }, [flag])

    return (
        <TodoContext.Provider value={{
            text,
            setText,
            todo,
            handleTodo,
            deleteTodo,
            updateTodo,
        }}>
            {children}
        </TodoContext.Provider>
    )
}

export const useTodo = () => useContext(TodoContext)