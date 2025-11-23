"use client"

import { Menu } from "lucide-react"

export default function Header({toggleSidebar}){
    return(
        <section className="bg-white fixed w-full top-0 shadow-sm px-4 py-4 flex items-center-safe gap-3">
            <div className="block md:hidden">
                <button onClick={toggleSidebar}>
                      <Menu/>  
                </button>
            </div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
</section>

    )
}