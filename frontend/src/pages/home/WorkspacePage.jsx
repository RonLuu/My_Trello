import React from 'react'
import { FiBell } from "react-icons/fi";
import { RxDashboard } from "react-icons/rx";
import SideBar from "../../component/SideBar.jsx"
import WorkSpace from "../../component/WorkSpace.jsx"
const WorkspacePage = () => {
  return (
    <div className='flex flex-col h-screen w-screen'>
      <div className='flex justify-between items-center w-screen h-15 bg-[#242A30]'>
        <div className='flex items-center ml-5 gap-3'>
          <div><RxDashboard size={27} /></div>
          <div>
            <img
              className='h-13'
              src="skipli_logo.png"
            />
          </div>
        </div>
        <div className='flex items-center mr-5 gap-3'>
          <div><FiBell size={23} /></div>
          <div className="flex justify-center items-center w-10 h-10 rounded-full bg-[#CC1D08] text-white">
            {/* TODO Link username */}
            RL
          </div>
        </div>

      </div>
      <div className='flex flex-1 gap-25 w-screen bg-[#2F3840] pt-14 pl-20 pr-20'>
        <SideBar/>
        <WorkSpace/>
      </div>
    </div>
  )
}

export default WorkspacePage