import { useForm } from "react-hook-form"
import { nanoid } from "nanoid"
import { toast } from "react-toastify"
import { todocontext } from "../Wrapper"
import { useContext } from "react"
const Create = () => {

    const [todos,settodos] = useContext(todocontext)
    
    const {register,handleSubmit,reset,formState:{errors}} = useForm()

    const SubmitHandler = (data)=>{
   
      data.id = nanoid(),
      data.isCompleted = false

      let copytodos = [...todos]
      copytodos.push(data)
      settodos(copytodos)

      toast.success('Todo Created Successfully!')

      reset()
    }



    return (
      <div className="w-[55%] border-3 border-white p-8 pt-12">
          <h1 className="text-6xl font-bold pl-1 mb-2">SET</h1>
          <h1 className="text-7xl font-bold text-blue-500 mb-2 ">REMINDER</h1>
          <h1 className="text-6xl font-bold pl-1 mb-2">FOR</h1>
          <h1 className="text-6xl font-bold pl-1 mb-10">TASKS</h1>
          <form onSubmit={handleSubmit(SubmitHandler)}>
            <input className="text-5xl w-full  pb-4  pl-4 border-b-2 outline-none mb-2" {...register('title',{required:`title shouldn't be empty!`})} type="text" placeholder="title" />
            <small className="font-thin text-[18px] text-blue-500 pl-4">{errors?.title?.message}</small><br />
            <button className="text-2xl font-bold bg-blue-500 px-5 py-3 rounded-sm mt-10">CREATE TODO</button>
          </form>
      </div>
    )
}

export default Create
