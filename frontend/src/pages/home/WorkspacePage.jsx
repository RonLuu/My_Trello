import React, { useState } from 'react'
import { FiBell } from "react-icons/fi";
import { RxDashboard } from "react-icons/rx";
import SideBar from "../../component/SideBar.jsx"
import WorkSpace from "../../component/WorkSpace.jsx"
import Task from "../../component/Task.jsx"
const WorkspacePage = () => {

  const [currentWorkspace] = useState("My Trello Board1")
  const workspaces = ["My Trello Board1", "My Trello Board2"]

  return (
    <div className='flex flex-col h-screen w-screen'>
      <div className='flex justify-between items-center w-screen h-15 bg-[#2B3035]'>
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
      <div className='flex flex-1 w-screen bg-[#2F3840]'>
        <SideBar/>
        {!currentWorkspace && 
          <div className='flex-1 h-150 pt-10 pl-10'>
            <h1 className='text-xl text-gray-100 mb-5'>Your workspaces</h1>
            <div className='flex gap-7'>
                  {
                    workspaces.length != 0 && workspaces.map((workspace) => (
                      <div className='flex justify-center items-center border rounded bg-white h-30 w-50'>
                        {workspace}
                      </div>))
                  }
                  < div className='flex justify-center items-center border rounded border-gray-100 h-30 w-50'>
                    <button className='text-gray-100'>+ Create a new board</button>
                  </div>
            </div>
          </div>
        }

        {currentWorkspace && 
          <WorkSpace/>
        }
      </div>
    </div>
  )
}

export default WorkspacePage