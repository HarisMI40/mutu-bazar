import { NextRequest, NextResponse } from 'next/server'
import { searchProducts } from '@/lib/data'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q') || ''
    
    const results = await searchProducts(query)
    
    return NextResponse.json({
      success: true,
      data: results
    })
  } catch (error) {
    console.error('Search API error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to search products' 
      },
      { status: 500 }
    )
  }
}
