import React from 'react'
import Task from './Task'
import { FaUserCircle } from "react-icons/fa";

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
    const tasks = [task1, task2, task3]
    return (
        <>
            <div className='flex-1 flex flex-col'>
                <div className='flex justify-between items-center h-15 px-4 bg-[#743254]'>
                    <h1 className='text-xl text-white'>My Trello Board</h1>
                    <div className='flex justify-center items-center gap-2 text-gray-300 border rounded h-8 w-35'>
                        <FaUserCircle className=''/>
                        <button>Invite member</button>
                    </div>
                </div>
                <div className='flex-1 flex gap-4 p-4 bg-white'>
                    {tasks.map((task)=><Task key={task.title} task={task}/>)}
                </div>
            </div>

            <script>
                let tasks = document.getElementsByClassName("task")
                console.log(tasks)
            </script>
        </>
    )
}

export default WorkSpace