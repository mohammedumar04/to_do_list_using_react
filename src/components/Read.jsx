import { toast } from "react-toastify"
import { todocontext } from "../Wrapper"
import { useContext } from "react"

const Read = () => {

    const [todos,settodos] = useContext(todocontext)

    const DeleteHandler = (id)=>{
      const filteredtodo = todos.filter((todo)=> todo.id != id)
      settodos(filteredtodo)

      toast.error('Todo Deleted Successfully!')
    
    }

  const rendertodos = todos.map((todo)=>{
    return <li className="text-2xl text-blue-500 font-bold flex justify-between p-4 11 bg-white mb-6" key={todo.id}>{todo.title}  <button className="text-sm font-bold bg-blue-500 text-white py-2 px-6 rounded-sm" onClick={()=>{DeleteHandler(todo.id)}}>Delete</button></li>
  })

  return (
    <div className="pendingDiv w-[45%] text-center border-3 border-white p-8 pt-10  flew-col overflow-y-scroll ">
        <h2 className="text-6xl font-bold text-blue-500 mb-6 p-4">PENDING <span className="text-white ">TODOS</span></h2>
        <ol>{rendertodos}</ol>
    </div>
  )
}

export default Read
