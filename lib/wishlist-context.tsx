"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"
import type { WishlistItem } from "./types"

const STORAGE_KEY = "mutu-bazar-wishlist"

interface WishlistContextType {
  wishlistItems: WishlistItem[]
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (productId: string) => void
  clearWishlist: () => void
  getWishlistCount: () => number
  isLoaded: boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

interface WishlistProviderProps {
  children: ReactNode
}

export function WishlistProvider({ children }: WishlistProviderProps) {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    console.log(`[WishlistProvider] Loading wishlist from localStorage...`)
    const stored = localStorage.getItem(STORAGE_KEY)
    console.log(`[WishlistProvider] Stored data:`, stored)
    
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        console.log(`[WishlistProvider] Parsed data:`, parsed)
        
        const items: WishlistItem[] = parsed.map((item: WishlistItem) => ({
          ...item,
          addedAt: new Date(item.addedAt)
        }))
        console.log(`[WishlistProvider] Loaded wishlist items:`, items)
        setWishlistItems(items)
      } catch (error) {
        console.error("[WishlistProvider] Error parsing wishlist from localStorage:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      console.log(`[WishlistProvider] Saving to localStorage:`, wishlistItems)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlistItems))
    }
  }, [wishlistItems, isLoaded])

  const addToWishlist = (productId: string) => {
    console.log(`[WishlistProvider] Request to add product ${productId}`)
    setWishlistItems(prev => {
      // Check if product already exists in current state
      const existingItem = prev.find(item => item.productId === productId)
      if (existingItem) {
        console.log(`[WishlistProvider] Product ${productId} already in wishlist`)
        return prev // Return previous state unchanged
      }

      const newItem: WishlistItem = {
        id: `wishlist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId,
        addedAt: new Date()
      }

      console.log(`[WishlistProvider] Adding product ${productId} to wishlist:`, newItem)
      console.log(`[WishlistProvider] Previous wishlist items:`, prev)
      
      const newList = [...prev, newItem]
      console.log(`[WishlistProvider] New wishlist items:`, newList)
      return newList
    })
  }

  const removeFromWishlist = (productId: string) => {
    console.log(`[WishlistProvider] Removing product ${productId} from wishlist`)
    setWishlistItems(prev => {
      console.log(`[WishlistProvider] Previous wishlist items before removal:`, prev)
      const newList = prev.filter(item => item.productId !== productId)
      console.log(`[WishlistProvider] New wishlist items after removal:`, newList)
      return newList
    })
  }

  const isInWishlist = (productId: string): boolean => {
    const result = wishlistItems.some(item => item.productId === productId)
    console.log(`[WishlistProvider] Checking if ${productId} is in wishlist:`, result, `Current items:`, wishlistItems.map(item => item.productId))
    return result
  }

  const toggleWishlist = (productId: string) => {
    if (isInWishlist(productId)) {
      removeFromWishlist(productId)
    } else {
      addToWishlist(productId)
    }
  }

  const clearWishlist = () => {
    console.log(`[WishlistProvider] Clearing wishlist`)
    setWishlistItems([])
  }

  const getWishlistCount = (): number => {
    return wishlistItems.length
  }

  const value: WishlistContextType = {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    toggleWishlist,
    clearWishlist,
    getWishlistCount,
    isLoaded
  }

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist(): WishlistContextType {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
