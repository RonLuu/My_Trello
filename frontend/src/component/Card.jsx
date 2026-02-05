import React from 'react'

const Card = ({card}) => {
  return (
    <div class='card' className='flex items-center p-2 mb-2 border rounded w-60 h-10 text-gray-300 bg-gray-800'
      draggable
      >{card}</div>
  )
}

export default Card