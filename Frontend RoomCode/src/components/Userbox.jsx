import React from 'react'
import Avatar from "react-avatar"


function Userbox({username}) {
  return (
    <div className='flex flex-col my-2'>
        <Avatar name={username} size={50} round="14px" />
        <span className='text-white ml-2 font-bold'> {username} </span>
    </div>
  )
}



export default Userbox
