import { useTodo } from '../component/context/TodoContext'
import { Header } from '../component/Header'
import { MainSection } from '../component/MainSection'
import { Footer } from '../component/Footer'


export const Home = () => {
    const { text,setText,handleTodo,todo}=useTodo()
    // console.log(todo);
    
    return (
        <>
            <Header />
            <div className="flex mb-4 m-2">
                <input type="text" value={text} onChange={(e) => setText(e.target.value)}  placeholder='enter text' className="flex-shrink p-2 rounded-l-md border border-gray-300 focus:outline-none" />
                <button onClick={() => handleTodo(text)} className="bg-indigo-500 text-white px-4 py-2 rounded-r-md hover:bg-indigo-600">add</button>
            </div>
            <MainSection />
            <Footer />


        </>
    )
}
