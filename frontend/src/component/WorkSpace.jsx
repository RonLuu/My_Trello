import React, { useState } from 'react'
import Card from './Card'
import { FaUserCircle } from "react-icons/fa";

import { DndContext } from '@dnd-kit/core';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchCards } from '../functions/fetchApi';
import toast from 'react-hot-toast';

const WorkSpace = ({boardId}) => {
    const queryClient = useQueryClient()
    const { data: cards } = useQuery({
        queryKey: ["cards"],
        queryFn: () => { return fetchCards(boardId) }
    })
    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [showCreateCard, setShowCreateCard] = useState(false)
    const { mutate: createCard } = useMutation({
        mutationFn: async ({ boardId, name, description }) => {
            try {
                const token = localStorage.getItem("accessToken");
                const res = await fetch(`/api/boards/${boardId}/cards`, {
                    method: "POST",
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": `Bearer ${token}`,
                    },
                    body: JSON.stringify({ name, description }),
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
            setName("")
            setDescription("")
            toast.success("Card created successfully")
            queryClient.invalidateQueries({ queryKey: ["cards"] })
        }
    })
    const handleCreateCard = (e) => {
        e.preventDefault()
        setShowCreateCard(false)
        createCard({ boardId, name, description })
    }

    
    const { mutate: moveTask } = useMutation({
        mutationFn: async ({ fromCardId, taskId, toCardId }) => {
            const token = localStorage.getItem("accessToken");

            const res = await fetch(`/api/boards/${boardId}/cards/${fromCardId}/tasks/${taskId}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ card_id:toCardId }),
                }
            );

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Failed to move task");
            }

            return true;
        },

        onSuccess: () => {

            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    });

    function handleDragDrop({active, over}) {
        if (!over)
        {
            return
        }
        const [fromCardId, taskId] = active.id.split(":");
        const toCardId = over.id;
        if (fromCardId === toCardId) {
            return
        }
        
        console.log(fromCardId, taskId, toCardId)
        moveTask({fromCardId,taskId, toCardId})
    }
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
                {showCreateCard && 
                    <div className='fixed z-50 flex w-screen h-screen justify-center items-center'>
                <form className='flex flex-col items-center gap-5 w-80 h-50 rounded bg-[#242A30]' onSubmit={handleCreateCard}>
                    <input className='mt-5 text-white'
                        placeholder='name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}></input>
                    <input className='text-white'
                        placeholder='description'
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}></input>
                    <button className='text-white border w-30 h-10 hover:bg-gray-500'>
                        Add Card
                    </button>
                </form>
                </div>
                }
                <DndContext onDragEnd={handleDragDrop}>
                    <div className='flex-1 flex gap-4 p-4 bg-white'>
                        {cards?.map((card) => ( 
                            <Card key={card.id} boardId={boardId} card={card}/>
                        ))}
                        <div className={`basis-1/4 flex flex-col self-start border rounded p-3 bg-[#A16081]`}>
                            <div className='hover:bg-gray-300 rounded px-2 text-white' onClick={()=>setShowCreateCard(true)}><button>+ Add another card</button></div>
                        </div>
                    </div>
                </DndContext>
            </div>

        </>
    )
}

export default WorkSpace