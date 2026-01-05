"use client"
import Sidebar from "@/components/Sidebar"
import { useEffect, useState } from "react"
import { IoMenuOutline } from "react-icons/io5"

type Todo={
    id:number
    title:string
    completed: boolean
    dueDate: string
}
 
type Props ={
    todos: Todo[]
}

export default function Completedpage({todos = []}:Props) {
    const [completedTodos,setcompletedTodos] = useState<Todo[]>([])
    const [isSidebarOpen, SetIsSidebarOpen] = useState(false)

    const toggleSidebar = () =>{
        SetIsSidebarOpen (prev => !prev)
    }

    useEffect(() => {
      const saved = localStorage.getItem("todos")
        if (!saved) return 
        const todos: Todo[] = JSON.parse(saved)
        setcompletedTodos(todos.filter(todo => todo.completed)) 
    },[])
    
    return (
        <div className="  items-center justify-center text-center">
            <Sidebar isopen={isSidebarOpen} toggleSidebar={toggleSidebar} />
            <IoMenuOutline onClick={toggleSidebar} className="text-white text-3xl cursor-pointer absolute left-6 mt-6"/>
            <h1 className=" bg-[#8bca84] text-[#276221] text-5xl font-extrabold p-4 text-shadow-black  text-shadow-lg/20"> Completed task </h1>

            <div className="mt-10 p-3 flex items-center justify-center text-2xl font-medium text-[#276221]    ">
             {completedTodos.length === 0 ?(
                <p>No Completed task yet</p>
            ):(
                <ul className="list-outside list-disc">{completedTodos.map(todo => (
                    <li key={todo.id}>
                      <p className="line-through text-gray-500"> {todo.title}</p> 
                      <p className="text-xs text-gray-400">
                        Due: {new Date(todo.dueDate).toDateString()}</p> 
                    </li>
                ))}</ul>
            )}   
            </div>
            
        </div>
    )
}