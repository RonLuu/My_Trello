import React from 'react'

const WorkSpace = () => {
    const workspaces = ["My Trello Board1", "My Trello Board2"]
    return (
        <div className='flex-1 h-150 '>
            <h1 className='text-xl text-gray-100 mb-5'>Your workspaces</h1>
            <div className='flex gap-7'>
                {workspaces.length != 0 && workspaces.map((workspace) => (
                    <div className='flex justify-center items-center border rounded bg-white h-30 w-50'>
                        {workspace}
                    </div>
                ))}
                <div className='flex justify-center items-center border rounded border-gray-100 h-30 w-50'>
                    <button className='text-gray-100'>+ Create a new board</button>
                </div>
            </div>
            
        </div>
    )
}

export default WorkSpace