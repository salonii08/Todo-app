'use client'
import Sidebar from "@/components/Sidebar"
import Todoform from "@/components/todoform"
import TodoList from "@/components/todoList"
import { useEffect, useState } from "react"
import { IoMenuOutline } from "react-icons/io5"

type Todo ={
    id: number
    title: string
    completed: boolean
    dueDate: string
}
export default function Addtask(){
   const [todos, setTodos] = useState <Todo[]>([])
   const [isSidebarOpen, SetIsSidebarOpen] = useState(false)

   const toggleSidebar = ()=> {
    SetIsSidebarOpen(prev =>! prev)
   }

   //Load todos
   useEffect(() => {
    const saved = localStorage.getItem("todos") //get saved data
    if (saved) setTodos(JSON.parse(saved)) //if exist, load it
   },[])  
   
   // save todos
   useEffect (() => {
    localStorage.setItem("todos",JSON.stringify(todos))
   },[todos])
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
    <div>
        <Sidebar isopen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        <div className="w-full relative flex items-center justify-center bg-[#8bca84]  gap-4 p-3 mb-10">
            <IoMenuOutline onClick={toggleSidebar} className="text-white text-3xl cursor-pointer absolute left-4" />
            <h1 className="text-[#276221] text-5xl font-extrabold p-2 text-shadow-black  text-shadow-lg/20 text-center ">Add to do task</h1>
         </div> 
             <div className="flex flex-col items-center justify-center">
                <Todoform addTodo={addTodo} />
                <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
             </div>
            
       
    </div>
       
    )

}

    

   