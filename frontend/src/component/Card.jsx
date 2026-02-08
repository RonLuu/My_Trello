import React, { useState } from 'react'
import Task from "./Task.jsx"
import { useDroppable } from '@dnd-kit/core'
import { GrFormSchedule } from "react-icons/gr";
import { fetchTasks } from '../functions/fetchApi.js';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

const Card = ({boardId, card}) => {
    const queryClient = useQueryClient()
    const { data: tasks } = useQuery({
        queryKey: ["tasks", boardId, card.id],
        queryFn: () => { return fetchTasks({ boardId, cardId:card.id }) }
    })
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("");
    const [showCreateTask, setShowCreateTask] = useState(false)

    const { mutate: createTask } = useMutation({
            mutationFn: async ({ boardId, title, description, status }) => {
                try {
                    const token = localStorage.getItem("accessToken");
                    const res = await fetch(`/api/boards/${boardId}/cards/${card.id}/tasks`, {
                        method: "POST",
                        headers: {
                            "Content-type": "application/json",
                            "Authorization": `Bearer ${token}`,
                        },
                        body: JSON.stringify({ title, description, status }),
                    })
                    const data = await res.json()
                    if (!res.ok) {
                        throw new Error(data.error || "Failed to create board")
                    }
                    return data
                } catch (error) {
                    throw new Error(error)
                }
            },
            onSuccess: () => {
                setTitle("")
                setDescription("")
                setStatus("")
                console.log(tasks)
                toast.success("Tasks created successfully")
                queryClient.invalidateQueries({ queryKey: ["tasks"] })
            }
        })
    const handleCreateTask = (e) => {
        e.preventDefault()
        setShowCreateTask(false)
        createTask({boardId, title, description, status })

    }
    const {isOver, setNodeRef} = useDroppable({
        id: card.id
    })
    
    return (
        <div className={`basis-1/4 flex flex-col self-start border rounded p-3 ${isOver? "bg-gray-700" : "bg-black"}`}>
            {showCreateTask &&
                <div className='fixed z-50 flex w-screen h-screen justify-center items-center'>
                    <form className='flex flex-col items-center gap-5 w-80 h-50 rounded bg-[#242A30]' onSubmit={handleCreateTask}>
                        <input className='mt-5 text-white'
                            placeholder='title'
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}></input>
                        <input className='text-white'
                            placeholder='description'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}></input>
                        <input className='text-white'
                            placeholder='status - In progress/commit/issue'
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}></input>
                        <button className='text-white border w-30 h-10 hover:bg-gray-500'>
                            Add Card
                        </button>
                    </form>
                </div>
            }
            <h1 className='text-gray-300 text-xl my-3'>{card.name}</h1>
            <div ref={setNodeRef}>
                {(tasks?.length === 0 ) && (<div className='flex items-center mb-2 w-60 h-10 text-gray-300 '>No card here</div>) }
                { tasks?.map((task) => <Task key={task.id} task={task} cardId={card.id}/>)}
            </div>
            <div className='flex justify-between text-gray-300 text-md my-2'>
                <button className='hover:bg-gray-500 rounded px-2' onClick={()=>{setShowCreateTask(true)}}>+ Add a task</button>
                <button className='hover:bg-gray-500 rounded-full'><GrFormSchedule size={25}/></button>    
            </div>
        </div>
    )
}

export default Card