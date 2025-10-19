import React from 'react'

const GlassBG = () => {
  return (
    <div className="absolute inset-0 z-1 overflow-hidden">
        <div className='absolute top-1/15 right-1/14 w-26 h-25 bg-purple-700 rounded-full mix-blend-multiply filter blur-xl opacity-50'></div>
        <div className="absolute top-1/3 left-1/15 w-23 h-22 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
        <div className="absolute top-3/4 right-1/4 w-36 h-36 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
        <div className="absolute bottom-1/4 left-1/2 w-20 h-20 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-50"></div>
    </div>
  )
}

export default GlassBG