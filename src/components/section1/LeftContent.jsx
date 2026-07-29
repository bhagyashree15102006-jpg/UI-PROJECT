import React from 'react'
import { ArrowUpRight } from "lucide-react";
import HeroText from './HeroText';
import Arrow from './Arrow';


const LeftContent = () => {
  return (
    <div className='flex flex-col justify-between px-4 h-full w-1/2'>
       <HeroText />
       <Arrow />
       </div>
  )
}

export default LeftContent