"use client"
import React, { useState } from 'react'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);
  return (

    <div className='flex flex-col'>
        <nav className='bg-white fixed w-full top-0 z=50'>
            <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
                <h1 className='text-2xl text-black font-bold'>Hello</h1>

                <ul className='hidden md:flex space-x-6 text-gray-700'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Pricing</li>
                    <li>Node</li>
                </ul>

                

                <button className='md:hidden p-2 text-black text-2xl rounded-2xl'
                onClick={()=>setIsOpen(!isOpen)}>
                    {isOpen ? "X" : "="}
                </button>
            </div>

            {isOpen && (
                <ul className='md:hidden bg-white px-6 py-4 space-y-4 text-black'>
                     <li>Home</li>
                    <li>About</li>
                    <li>Pricing</li>
                    <li>Node</li>
                </ul>
            )}
        </nav>

        
    </div>
  )
}

export default Navbar