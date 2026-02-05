import React from 'react'
import Card from "./Card.jsx"
import { useDroppable } from '@dnd-kit/core'

    const Task = ({task}) => {
        const {isOver, setNodeRef} = useDroppable({
            id: task.title
        })

        return (
            <div className= {`flex flex-col w-72 self-start border rounded ${isOver? "bg-gray-700" : "bg-black"} p-3`}>
                <h1 className='text-gray-300 text-xl my-3'>{task.title}</h1>
                <div ref={setNodeRef}>
                    { task.cards.length === 0 && (<div className='text-gray-500'>No card here</div>) }
                    { task.cards.map((card) => <Card key={`${task.title}/${card}`} card={card} id={`${task.title}/${card}`}/>) }
                </div>
                <div className='text-gray-300 text-lg my-3'><button>+ Add a card</button></div>
            </div>
        )
    }

    export default Task