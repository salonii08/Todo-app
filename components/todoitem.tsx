import { FaTrash } from "react-icons/fa"

 
 type Todo ={
    id: number
    title: string
    completed: boolean
    dueDate: string
 }
 type Props ={
    todo : Todo
    toggleTodo : (id: number) => void
    deleteTodo: (id: number) => void
 }
 export default function TodoItem ({todo, toggleTodo, deleteTodo}: Props){
    return(
      <li className="flex  items-center justify-center border p-2 rounded bg-[#AFE1AF]">
         <div className="space-x-4 flex ">
            <input type="checkbox" checked={todo.completed} onChange={()=>toggleTodo(todo.id)} />
           <span onClick={() => toggleTodo(todo.id)} className= {`cursor-pointer ${todo.completed ? "line-through text-gray-400":""}`}>
            {todo.title}
         </span> 
         <p>Due: {new Date (todo.dueDate).toDateString()}</p>
           <button onClick={() => deleteTodo(todo.id)} className="text-red-500">
            <FaTrash/>
           </button>
         </div>
         


      </li>
    )
 }