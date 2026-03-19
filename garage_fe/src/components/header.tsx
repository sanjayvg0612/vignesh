import React from 'react'
import { useNavigate } from 'react-router-dom'

function Header() {
const navigate = useNavigate();
    return (
        <div className='m-2 flex justify-between items-center border-b-2 border-gray-400'>
            <div className='flex items-center'>
                <img className='w-18 h-18' src='../public/png/logo.png' alt='logo' ></img>
                <h1 className='text-2xl font-bold px-2 text-[#086f99]'>Venus Garages Management System</h1>
            </div>
            <div>
                <button className="px-6 py-2 mr-2 bg-white text-black rounded-xl border border-gray-400 hover:bg-[#086f99]  hover:border border-black hover:text-white transition duration-300">Sign In</button>
                <button  onClick={()=>navigate('/signup')} className="px-4 py-2 bg-[#086f99] text-white rounded-xl hover:text-black border border-[#086f99] transition duration-300">Get Started</button>
            </div>
        </div>
    )
}

export default Header 