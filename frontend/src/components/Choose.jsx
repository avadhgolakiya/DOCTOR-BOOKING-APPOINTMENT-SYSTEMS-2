import React from 'react'

const Choose = ({title,reason,className = "" }) => {
  return (
    <div className={`par border border-gray-700 border-r-0 px-10 lg:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-500 text-gray-400 cursor-pointer bg-gray-800 ${className}`}>
            <strong className='text-gray-200'>{title}</strong>
            <p>{reason}</p>
    </div>
  )
}

export default Choose
