import { create } from "zustand"
import {devtools,persist} from "zustand/middleware"

const store=(set)=>({
    tasks: [],
    addTask:(title,state)=>set((store)=>({tasks:[...store.tasks,{title,state}]}),false ,"addTask"),
    deleteTask:(title)=>set((store)=>({tasks:store.tasks.filter((task)=>task.title!=title)}),),
    moveTask:(title,stateToMove)=>set((store)=>({tasks:store.tasks.map((task)=>task.title==title?{...task,state:stateToMove}:task) }) )
})

export const useStore=create(persist(devtools(store),{name:"store"}));