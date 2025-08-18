import SiteHeader from '@/components/site-header'
import React from 'react'

const Header = ({children} :{children: React.ReactNode}) => {
  return (
    <div className="relative w-full z-0 bg-[#009966] lg:bg-transparent">
      <SiteHeader />

      {children}

    </div>
  )
}

export default Header