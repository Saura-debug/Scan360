import React from 'react'
import Login from '../Login/Login'
import Signup from '../signup/Signup'
import { useState } from 'react'

export default function Authentication() {
  const [islogin,setislogin] = useState(false);
  return (
    <div className='w-[20%] h-[40%] bg-gray-800'>
      <div className='flex justify-center mt-[5%]'>
        <button onClick={()=>{setislogin(true)} } style={{backgroundColor : islogin? "blue":'white'}} className='font-serif font-cinzel text-3xl h-[40%] w-[30%]  text-center rounded-2xl'>Login</button>
        <button onClick={()=>{setislogin(false)}} style={{backgroundColor:!islogin?"blue":"white"}} className='font-serif font-cinzel text-3xl h-[40%] w-[30%] text-center rounded-2xl '>Signup</button>
      </div>

 {islogin ? ( <Login/>):( <Signup/>)}
       
       
    </div>
  )
}
