import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-pink-700 text-white flex justify-between items-center px-6 py-4">
      <div className="font-bold text-xl">
        <span className="text-pink-500">&lt;</span>PassOP
          <span className="text-pink-500">/&gt;</span>
      </div>
      <ul className="flex gap-6">
        <li><a href="/" className='hover:font-bold'>Home</a></li>
        <li><a href="/" className='hover:font-bold'>About</a></li>
        <li><a href="/" className='hover:font-bold'>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar