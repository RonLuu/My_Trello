import React, { useState } from 'react'
import { FiBell } from "react-icons/fi";
import { RxDashboard } from "react-icons/rx";
import { CiEdit } from "react-icons/ci";
import { FaTrash } from "react-icons/fa";
import SideBar from "../../component/SideBar.jsx"
import WorkSpace from "../../component/WorkSpace.jsx"
import Task from "../../component/Card.jsx"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchWorkspaces } from '../../functions/fetchApi.js';
import toast from 'react-hot-toast';
const WorkspacePage = () => {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [createWorkSpace, setCreateWorkspace] = useState(false)
  const [editingWorkspace, setEditingWorkspace] = useState(false)
  const [editWorkSpace, setEditWorkspace] = useState(false)
  const [currentWorkspace, setCurrentWorkspace] = useState(null)
  
  const queryClient = useQueryClient()
  const { data: workspaces } = useQuery({
    queryKey: ["workspaces"],
    queryFn: () => { return fetchWorkspaces() }
  })

  const {mutate:createBoard} = useMutation({
    mutationFn: async ({name, description}) => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await fetch("/api/boards/", {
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
    onSuccess: ()=> {
      setName("")
      setDescription("")
      toast.success("Board created successfully")
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
    }
  })
  const handleCreateBoard = (e) => {
    e.preventDefault()
    setCreateWorkspace(false)
    createBoard({name, description})
  }

  const { mutate: deleteBoard } = useMutation({
    mutationFn: async (workspaceId) => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await fetch(`/api/boards/${workspaceId}`, {
          method: "DELETE",
          headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        })
        
        if (!res.ok) {
          throw new Error("Failed to create board")
        }
      } catch (error) {
        throw new Error(error)
      }
    },
    onSuccess: () => {
      toast.success("Board deleted successfully")
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
    }
  })
  const handleDeleteBoard = (workspaceId) => {
    deleteBoard(workspaceId)
  }

  const { mutate: editBoard } = useMutation({
    mutationFn: async (workspaceId) => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await fetch(`/api/boards/${workspaceId}`, {
          method: "PUT",
          headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
          body : JSON.stringify({name, description})
        })
        const data = await res.json()
        if (!res.ok) {
          throw new Error(data.error || "Failed to edit board")
        }
        return data

      } catch (error) {
        throw new Error(error)
      }

    },
    onSuccess: () => {
      setName("")
      setDescription("")
      toast.success("Board edited successfully")
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
    }
  })
  const handleEditBoard = (e) => {
    e.preventDefault();
    setEditWorkspace(false)
    editBoard(editingWorkspace)
  }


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
        <SideBar />
        {createWorkSpace && 
          <div className='fixed z-50 flex w-screen h-screen justify-center items-center'>
            <form className='flex flex-col items-center gap-5 w-80 h-50 rounded bg-[#242A30]' onSubmit={handleCreateBoard}>
                <input className='mt-5 text-white'
                placeholder='name'
                value={name}
                onChange={(e) => setName(e.target.value)}></input>
              <input className='text-white'
                placeholder='description'
                value={description}
                onChange={(e)=> setDescription(e.target.value)}></input>
              <button className='text-white border w-30 h-10 hover:bg-gray-500'>
                  Add board
                </button>
            </form>
          </div>
        }
        {editWorkSpace && 
          <div className='fixed z-50 flex w-screen h-screen justify-center items-center'>
            <form className='flex flex-col items-center gap-5 w-80 h-50 rounded bg-[#242A30]' onSubmit={handleEditBoard}>
                <input className='mt-5 text-white'
                placeholder='name'
                value={name}
                onChange={(e) => setName(e.target.value)}></input>
              <input className='text-white'
                placeholder='description'
                value={description}
                onChange={(e)=> setDescription(e.target.value)}></input>
              <button className='text-white border w-30 h-10 hover:bg-gray-500'>
                  Edit board
                </button>
            </form>
          </div>
          
        }
        {!currentWorkspace &&
          <div className='flex-1 h-150 pt-10 pl-10'>
            <h1 className='text-xl text-gray-100 mb-5'>Your workspaces</h1>
            <div className='flex gap-7'>
              {
                workspaces?.length != 0 && workspaces?.map((workspace) => (
                  <div className='flex flex-col justify-start border rounded bg-white' 
                  key={`${workspace.id}`}>
                    <CiEdit className='my-2 mx-3 hover:bg-gray-500' size={20} onClick={() => {
                      setEditWorkspace(true)
                      setEditingWorkspace(workspace.id)
                      }}/>
                    <div className='flex justify-center items-center h-30 w-50' onClick={() => setCurrentWorkspace(workspace.id)}>
                      {workspace.name}
                    </div>
                    <FaTrash className='my-2 mx-3 hover:bg-gray-500' onClick={()=>{handleDeleteBoard(workspace.id)}}/>
                  </div>
                  ))
              }
              <div 
                className='flex justify-center items-center border rounded border-gray-100 hover:bg-gray-500 '
                onClick={()=>setCreateWorkspace(true)}>
                <button className='text-gray-100 h-30 w-50'>+ Create a new board</button>
              </div>
            </div>
          </div>
        }

        {currentWorkspace &&
          <WorkSpace boardId={currentWorkspace}/>
        }
      </div>
    </div>
  )
}

export default WorkspacePage