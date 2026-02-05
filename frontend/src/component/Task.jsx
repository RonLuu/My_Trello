import React from 'react'
import Card from "./Card.jsx"
import { useDroppable } from '@dnd-kit/core'
import { GrFormSchedule } from "react-icons/gr";

const Task = ({ task, setTaskSchedule }) => {
    const {isOver, setNodeRef} = useDroppable({
        id: task.title
    })

    return (
        <div className={`basis-1/4 flex flex-col self-start border rounded p-3 ${isOver? "bg-gray-700" : "bg-black"}`}>
            <h1 className='text-gray-300 text-xl my-3'>{task.title}</h1>
            <div ref={setNodeRef}>
                {task.cards.length === 0 && (<div className='flex items-center mb-2 w-60 h-10 text-gray-300 '>No card here</div>) }
                { task.cards.map((card) => <Card key={`${task.title}/${card}`} card={card} id={`${task.title}/${card}`}/>) }
            </div>
            <div className='flex justify-between text-gray-300 text-md my-2'>
                <button className='hover:bg-gray-500 rounded px-2'>+ Add a card</button>
                <button className='hover:bg-gray-500 rounded-full'><GrFormSchedule size={25}/></button>    
            </div>
        </div>
    )
}

export default Task