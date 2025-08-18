import Image from 'next/image'
import React from 'react'

const HeroStand = () => {
  return (
    <div className='flex justify-center mt-4 pb-16 lg:pb-0'>
      <div className='relative w-[95%] lg:w-min lg:h-[400px] aspect-6/2 rounded-4xl'>
        <Image src="/image/hero/stand.png" fill alt="hero" className='rounded block lg:hidden' />
        <Image src="/image/hero/standHeroWithBackground.png" fill alt="hero" className='rounded hidden lg:block' />
      </div>
    </div>
  )
}

export default HeroStand