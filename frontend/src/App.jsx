import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import UpdateModal from "./component/UpdateModal"
import { TodoProvider } from "./component/context/TodoContext"


function App() {

  return (
    <>
    <TodoProvider>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />}/>
        <Route path="/update/:id" element={<UpdateModal />} />
    </Routes>
    
    </BrowserRouter>
    </TodoProvider>
    </>
  )
}

export default App
