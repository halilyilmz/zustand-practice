import React, { useMemo, useState } from 'react'
import Task from './Task'
import { useStore } from '../store'
import {shallow} from "zustand/shallow"
const Column = ({state}) => {
  const [text,setText]=useState("");
  const [open,setopen]=useState(false);

  const tasks =useStore(
    store=>store.tasks,
  )

  const addTask=useStore((store)=>store.addTask)

  
  let filteredTasks=useMemo( ()=> tasks.filter((task)=>task.state==state),[tasks])


  return (
    <div className='w-[20rem] p-[0.25rem] rounded-[4px] text-white bg-gray-800 min-h-[20rem]  '>
      <div className=' flex justify-between items-center'>
        <p>{state}</p>
        <button onClick={()=>{ setopen(true)}} className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800'>add</button>
      </div>
      
      {filteredTasks.map((task)=>{ return <Task  title={task.title} key={task.title} />})}

      {open&&( <div  className='w-screen h-screen absolute top-0 left-0'>
        <div className='w-screen h-screen absolute top-0 left-0 backdrop-blur-xs bg-black/30' onClick={()=>{setopen(false)}}></div>

        <div className=' absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-50 h-50 bg-cyan-400'>
          <input onChange={e=> setText(e.target.value)} value={text} type="text" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder='order name' />
          <button onClick={()=>{addTask(text,state),setText(""),setopen(false)}} className='text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800'>confirm</button>
          <button onClick={()=>{setopen(false)}} class="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900">cancel</button>
        </div>
      </div>)}

      </div>
  )
}

export default Column