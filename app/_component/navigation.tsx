'use client';

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Navigation = ({className = ""}) => {
  const pathname = usePathname()
  const nav = [
    { href: "/", label: "Products" },
    { href: "/stands", label: "Stands" },
  ]

  return (
    <nav className={cn("ml-2 sm:flex items-center gap-1", className)}>
      {nav.map((item) => {
        const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href))
        return (
          <Link key={item.href} href={item.href}>
            <Button
              variant={active ? "default" : "ghost"}
              className={cn("h-8", active ? "bg-emerald-600 hover:bg-emerald-600 text-white" : "lg:text-muted-foreground")}
            >
              {item.label}
            </Button>
          </Link>
        )
      })}
    </nav>
  )
}

export default Navigation