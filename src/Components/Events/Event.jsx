import React from 'react'
import SparklesPreview from './EventHeader'
import Contest from './Contest'
import PairProgramming from './PairProgramming'
import InfiniteMovingCardsDemo from './Navi'

export const Event = () => {
  return (
    <div>
    <SparklesPreview />
    <div className=" flex flex-col items-center w-full">
      <h2 className="text-3xl font-bold text-green-500">Upcoming Events</h2>
      <p>Stay tuned for upcoming events!</p>
      
       <InfiniteMovingCardsDemo/>
    </div>
    <div className="p-4 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-green-500">🔙 Reliving the Moments </h2>
      <p>A Glimpse into Our Legacy of Innovation!</p>
    </div>
    <div className='pt-4'>
       <Contest/> 
    </div>
    <div>
        <PairProgramming/>
    </div>

    </div>
  )
}

export default Event