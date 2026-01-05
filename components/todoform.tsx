'use client'

import { useState } from "react"

type Props = {
    addTodo :( title:string, dueDate:string ) => void
}
 
//creates a component named todoform and recieves addtodo as a prop
export default function Todoform ({ addTodo }: Props){   
    const [title, setTitle] = useState("")
    const [dueDate, setDueDate] = useState("")
     const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim()) return 
        addTodo(title, dueDate)
        setTitle("")
        setDueDate("")
     }
    return(
        <div>
            <form onSubmit={handleSubmit} className="flex gap-2" >
                <input value={title} onChange={(e) => setTitle(e.target.value)} type="description" className="border px-3 py-2 rounded w-64"  placeholder="Add a task ...." />
                <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                <button className="bg-[#8bca84] text-[#276221] py-3 px-6 rounded-lg" >Add</button>
            </form>
        </div>
    )
}