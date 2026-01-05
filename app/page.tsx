'use client'
import Sidebar from "@/components/Sidebar"
import Todoform from "@/components/todoform"
import TodoList from "@/components/todoList"
import { useState } from "react"
import { IoMenuOutline } from "react-icons/io5"
import img from "@/public/images/img.jpg"
import Image from "next/image"
type Todo ={
  id: number
  title: string
  completed: boolean
  dueDate: string
}

export default function page(){
  const [todos, setTodos] = useState <Todo[]>([])
  const [isSidebarOpen, SetIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    SetIsSidebarOpen (prev => !prev)
  }

  const addTodo = (title: string, dueDate:string) => {
    setTodos ([
      ...todos,
      {id: Date.now(), title, completed: false, dueDate}
    ])
  }
  const toggleTodo = (id: number) => {
      setTodos(
        todos.map(todo =>
          todo.id === id ? {...todo, completed : !todo.completed} :todo
        )
      )
    }
    const deleteTodo = (id: number) => {
      setTodos (todos.filter(todo => todo.id !== id))
    }

  return(
    <div >
      <Sidebar isopen= {isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className=""> 
       <div className="w-full relative flex items-center justify-center bg-[#8bca84]  gap-4 p-3 ">
        <IoMenuOutline onClick={toggleSidebar } className="text-white text-3xl cursor-pointer absolute left-4"  />
      <h1 className="text-[#276221] text-5xl font-extrabold p-2 text-shadow-black  text-shadow-lg/20 text-center "> TO DO </h1>
    </div>
    </div>
    {/* header */}
    <div className="  bg-linear-to-tl from-[#8bca84] to-white h-90   ">
      <div className="  flex pt-6 ">
        <h1 className="mx-51 p-10 font-bold text-[#276221] text-5xl  italic text-shadow-lg/20  ">Plan your day
        <span className="flex flex-col mx-52 pt-3 ">Find your Focus.
          <span className="mx-56 pt-3">Find your Flow.</span></span>
        </h1>
        <Image className="absolute right-0" src={img} alt="image" height={500} width={600} />
      </div>
    </div>
    </div>
    
    
   
  )
}

