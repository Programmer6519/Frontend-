import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();
    return (
        <div className='flex items-center w-75 justify-between'>
            <div className='flex rounded-[5px] border-red-500 hover:border-red-700 hover:rounded-[7px] text-white border-4 bg-red-500'>
                <button onClick={() => { navigate("/login") }}>Log In</button>
            </div>
            <div className='flex rounded-[5px] border-blue-500 hover:border-blue-700 hover:rounded-[7px] bg-blue-500 border-4 text-white '>
                <button onClick={() => { navigate("/signup") }}>Sign Up</button>
            </div>
        </div>
    )
}

export default Home