import React from 'react'
import SiteHeader from './site-header'

const Header = ({children} :{children: React.ReactNode}) => {
  return (
    <div className="relative w-full z-0 bg-[#009966] lg:bg-transparent">
      <SiteHeader />

      {children}

    </div>
  )
}

export default Header