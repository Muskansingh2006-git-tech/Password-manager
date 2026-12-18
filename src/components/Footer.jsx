import React from 'react'

 const Footer = () => {
  return (
    <div className='bg-pink-700 p-4  flex flex-col justify-center items-center px-4'>
        <div className="font-bold text-xl text-white">
        <span className="text-pink-500">&lt;</span>PassOP
          <span className="text-pink-500">/&gt;</span>
      </div>
        <div className='flex flex-row'>
        Created with
        <img className='w-[25px] h-[25px]' src='https://th.bing.com/th?id=OIF.wGz3F79sBU4QjMk5e%2fqX6Q&w=183&h=183&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3'/>
        </div>
    <div>by codewithMuskan</div>
    </div>
  )
}
export default Footer