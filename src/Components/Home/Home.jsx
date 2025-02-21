import React from 'react'
import { HeroParallaxDemo } from './Component/ui/Hero_para';
import { HeroScrollDemo } from './Component/ui/AboutScroll'
import { FeaturesSectionDemo } from './Component/ui/FeatureSection'
import { Example } from './Component/ui/FloatingPhone'
const Home = () => {
  return (
    <div>
        <div className=" h-full w-full bg-cover bg-center  ">
  <HeroParallaxDemo/>
    </div>
     <div><HeroScrollDemo /></div>
     <div>
        <FeaturesSectionDemo />
    </div>
        
    <div className="h-[40rem] flex flex-col items-center relative w-full">
    
     <Example />

  </div>
    </div>
  )
}

export default Home