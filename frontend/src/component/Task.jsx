import React from 'react'
import Card from "./Card.jsx"
const Task = ({task}) => {
    return (
        <div class='task' className='flex flex-col w-72 self-start border rounded bg-black p-3 '>
            <h1 className='text-gray-300 text-xl my-3'>{task.title}</h1>
            {task.cards.map((card) =><Card key={`${task.title}/${card}`} card={card}/>)}
            <div className='text-gray-300 text-lg my-3'><button>+ Add a card</button></div>
        </div>
    )
}

export default Task