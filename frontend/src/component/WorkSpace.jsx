import React, { useState } from 'react'
import Task from './Task'
import { FaUserCircle } from "react-icons/fa";

import { DndContext } from '@dnd-kit/core';

const WorkSpace = () => {
    const task1 = {
        title: "To do",
        cards: ["Project planning", "Kickoff meeting"],
    }
    const task2 = {
        title: "Doing",
        cards: [],
    }
    const task3 = {
        title: "Done",
        cards: ["Kickoff meeting"],
    }

    const [tasks, setTasks] = useState([task1, task2, task3])
    const [cardSchedule, setCardSchedule] = useState(null)

    function handleDragDrop({active, over}) {
        
        const [fromTaskTitle, cardTitle] = active.id.split("/")
        const toTaskTitle = over.id

        if (fromTaskTitle === toTaskTitle) {
            return
        }
        const newTasks = tasks.map(task => {
            if (task.title === fromTaskTitle) {
                return {
                    ...task,
                    cards: task.cards.filter(card => card != cardTitle)
                }
            }

            if (task.title === toTaskTitle) {
                return {
                    ...task,
                    cards: [...task.cards, cardTitle]
                }
            }

            return task;
        })

        setTasks(newTasks)
    }

    return (
        <>
            {cardSchedule && (
                <div className='fixed z-50 w-screen h-screen flex justify-center bg-amber-800'>
                    <div>

                    </div>

                </div>

            )}
            <div className='flex-1 flex flex-col'>
                <div className='flex justify-between items-center h-15 px-4 bg-[#743254]'>
                    <h1 className='text-xl text-white'>My Trello Board</h1>
                    <div className='flex justify-center items-center gap-2 text-gray-300 border rounded h-8 w-35'>
                        <FaUserCircle className=''/>
                        <button>Invite member</button>
                    </div>
                </div>
                <DndContext onDragEnd={handleDragDrop}>
                    <div className='flex-1 flex gap-4 p-4 bg-white'>
                        {tasks.map((task) => ( 
                            <Task key={task.title} task={task} setTaskSchedule={setCardSchedule}/>
                        ))}
                        <div className={`basis-1/4 flex flex-col self-start border rounded p-3 bg-[#A16081]`}>
                            <div className='hover:bg-gray-300 rounded px-2 text-white'><button>+ Add another list</button></div>
                        </div>
                    </div>
                </DndContext>
            </div>

        </>
    )
}

export default WorkSpace