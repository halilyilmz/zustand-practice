"use client"
import React, { useEffect, useState } from 'react'
import { useStore } from '../store'
import TrashCanIcon from '../icons/trashCanIcon'

const Task = ({title}) => {
    const [bg,setbg]=useState("bg-gray-300")
    const deleteTask=useStore((store)=>store.deleteTask);
    const [open,setopen]=useState(false);
    const moveTask=useStore((store)=>store.moveTask);
    let states=["ONGOING","PLANNED","DONE"];
    
    

    let task=useStore((store)=>store.tasks.find((task)=>task.title==title));
    let STATUS=task.state;
    
    states=states.filter((state)=>state!=task.state);

    useEffect(()=>{
        if(STATUS=="PLANNED"){
            setbg("bg-gray-500")
        }
        else if(STATUS=="ONGOING"){
            setbg("bg-blue-500")
        }
        else if(STATUS=="DONE"){
            setbg("bg-red-500")
        }
    },[STATUS])

    function handleMoving(stateToMove){
        moveTask(task.title,stateToMove);
        setopen(false);
    }

  return (
    <div className='w-full h-25 bg-white p-3 flex flex-col  justify-between mt-2 '>
        <div className='flex w-full h-[30px] justify-between'>
            <div className='text-black'>{title}</div>
            <div className={`${bg} h-7 w-20 flex justify-center items-center `}>{STATUS}</div>
        </div>
        

        <div className=' flex justify-between relative'>
            <button onClick={()=>{deleteTask(task.title)}} type="button" class="z-0 focus:outline-none focus:ring-4 font-medium rounded-lg text-sm  "><TrashCanIcon/></button>
            <button onClick={()=>{setopen(!open)}} type="button" class="z-0 border-2 font-medium rounded-lg text-sm px-3.5 py-1.5 text-black ">move to</button>

            {open&&
                <>
                <div className='z-10 fixed top-0 left-0 w-screen h-screen backdrop-blur-xs' onClick={()=>{setopen(false)}}></div>
                <div className='absolute right-0 bottom-[-90px] bg-white border-4 flex flex-col gap-1 z-20'>
                <button onClick={()=>handleMoving(states[0])} type="button" class="  border-2 font-medium rounded-lg text-sm px-3.5 py-1.5 text-black  ">{states[0]}</button>
                <button onClick={()=>handleMoving(states[1])} type="button" class="  border-2 font-medium rounded-lg text-sm px-3.5 py-1.5 text-black  ">{states[1]}</button>
            </div>
            </>
            }
            
            
        </div>
        </div>
  )
}

export default Task

