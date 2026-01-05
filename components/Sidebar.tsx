'use client'

import Link from "next/link"
import { AiOutlineFileDone } from "react-icons/ai"
import { IoMenuOutline } from "react-icons/io5"
import { MdOutlineHome } from "react-icons/md"
import { RiFileAddFill } from "react-icons/ri"

type SidebarProps = {
  isopen: boolean
  toggleSidebar: () => void
}

export default function Sidebar({isopen, toggleSidebar}: SidebarProps){
    return(
        <aside className={ `w-64 h-screen bg-[#AFE1AF] z-100 fixed top-0 left-0 transition-transform duration-300 ${isopen ? "translate-x-0 w-64": "-translate-x-full w-64"}` }>
         <button onClick={toggleSidebar} className="flex items-center gap-2 bg-[#276221] w-64 ">
           <h2 className="text-white text-2xl flex gap-2 p-6  ">
           <IoMenuOutline/> Menu</h2> 
         </button>

         <div className="grid items-center justify-center text-xl space-y-6  pt-12 ">
          
          <Link href="/" className="text-white flex gap-2 hover:bg-[#8bca84] w-64 p-6"><MdOutlineHome/> Home</Link>
          
          
          <Link href="/addtask" className="text-white flex gap-2 hover:bg-[#8bca84] p-6"><RiFileAddFill/> Add task</Link>
          
          <Link href="/completed" className="text-white flex gap-2 hover:bg-[#8bca84] p-6"><AiOutlineFileDone/>Completed</Link>

         </div>
          
        </aside>
    )
}