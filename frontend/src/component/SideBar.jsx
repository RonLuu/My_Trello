import React from 'react'
import { TbLayoutBoardSplit } from "react-icons/tb";
import { BsPeople } from "react-icons/bs";

const SideBar = () => {
  return (
      <div className='flex flex-col items-center w-60 bg-[#242A30] pt-5'>
        <div className='flex items-center h-10 w-55 border rounded border-gray-300 bg-[#162032] mt-5 gap-3 text-gray-300'>
            <TbLayoutBoardSplit className="ml-4" size={20}/>
            <span className='text-lg'>Boards</span>
        </div>
        <div className='flex items-center h-10 w-55 mt-5 gap-3 text-gray-300'>
              <BsPeople className="ml-5" size={20}/>
            <span className='text-lg'>All Members</span>
        </div>
    </div>
  )
}

export default SideBar