import React from 'react'

const Footer = () => {
  return (
    <div className='bg-gray-100'> 
        <footer className=" text-gray-400 py-6 text-center ">
    <p>
      © {new Date().getFullYear()} Hello. Built using React &
      Tailwind.
    </p>
  </footer>
  </div>
  )
}

export default Footer