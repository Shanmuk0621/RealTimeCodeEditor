import React from 'react'
import { useForm } from 'react-hook-form';
import { Code } from 'lucide-react'
import { useState } from 'react';
import {v4 as uuid} from "uuid"
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Room() {

    const [roomId, setRoomId] = useState('');
    const [name, setName] = useState('');
    const navigate = useNavigate();

  const {register,handleSubmit}  = useForm();

  const createNewRoom = (e)=>
  {
    e.preventDefault();

    const Id = uuid();
    setRoomId(Id);
    toast.success("Created a new Room");
    
  }

  const joinRoom = async ()=>
  {
    if (!roomId || !name) {
      toast.error("Room ID and name are required");
      return;
    }
    navigate(`/editor/${roomId}`,{state:{name}});

  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white flex  justify-center items-center' >
       
    
        <div className='border-1 gap-8 border-sky-100 flex flex-col justify-center items-center  w-100 h-100'>

          <div className='flex justify-center items-center'>
                <div className="w-10 h-10 bg-gradient-to-r mr-5 from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                            <Code className="w-6 h-6 text-white" />
                </div>  
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                CodeCollab
                </span>

          </div>
            
            <h3 className='font-bold text-xl'>  Paste Invitation Room ID </h3>
            <form onSubmit={handleSubmit(joinRoom)} className='flex flex-col justify-center items-center gap-5' >
                <input className='bg-gradient-to-l  from-purple-500 to-cyan-500 text-neutral-950 h-10 w-80 rounded-xl ' onChange={(e) => setRoomId(e.target.value)} value={roomId} type="text" placeholder='enter a room id'/>

                <input className='bg-gradient-to-l  from-purple-500 to-cyan-500 text-neutral-950 h-10 w-80 rounded-xl ' onChange={(e) => setName(e.target.value)} value={name} type="text" placeholder='Username'/>


                <button type='submit' className='bg-green-500 h-8 rounded-lg w-30 text-teal-50 ml-50'> Join  </button>
            </form>

            <h5> Don't have an invite code ? <button onClick={createNewRoom} className='text-green-400 underline' >create  new room </button>   </h5>
            
        </div>
    </div>
  )
}

export default Room


