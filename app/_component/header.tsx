import SiteHeader from '@/components/site-header'
import { cn } from '@/lib/utils'
import React from 'react'
interface propsHeader{
  children: React.ReactNode,
  className? : string
}

const Header = (props:propsHeader) => {
  return (
    <div className={cn("relative w-full z-0 bg-[#009966] lg:bg-transparent", props.className)}>
      <SiteHeader />

      {props.children}

    </div>
  )
}

export default Header