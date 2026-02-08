import React from 'react'
import { useDraggable } from '@dnd-kit/core';

const Task = ({task, cardId}) => {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: `${cardId}:${task.id}`,
  });
  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;
  // TODO Add card schedule modal
  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...listeners} 
      {...attributes} 
      className='flex items-center p-2 mb-2 border rounded w-60 h-10 text-gray-300 bg-gray-800'
    >
      {task.title}
    </div>
  )
}

export default Task