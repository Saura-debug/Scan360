import React from 'react'

export default function Signup() {
   function handlesubmit(e:React.FormEvent){
          e.preventDefault();
  
      }
  return (
    <div className='flex justify-center items-center pt-5' >
       <div>
        <form onSubmit={handlesubmit}>
            <div>
                <label htmlFor="Username" className='font-serif font-cinzel text-3xl   text-white  '>Username</label>
                <br />
            <input id='Username'  className = "border-1 border-white p-2 rounded" type="text" />

            </div>
            <div>
                <label htmlFor="email" className='font-serif font-cinzel text-3xl  text-white  '>Email</label>
                <br />
            <input id='email'  className = "border-1 border-white p-2 rounded" type="email" />

            </div>
            <div>
                <label htmlFor="password" className='font-serif font-cinzel text-3xl  text-white  '>Password</label>
                <br />
            <input id='password' className = "border-1 border-white p-2 rounded"type="password" />

            </div>
            <div className='flex justify-center pt-3'>
                <button className = ' h-[40%] w-[30%] bg-amber-50 text-black font-serif font-cinzel rounded'type='submit'>Signup</button>
            

            </div>
            
             

        </form>
    </div>
    </div>
  )
}
