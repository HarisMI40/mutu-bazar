import React from 'react'
import SiteHeader from './site-header'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const Hero = () => {
  return (
      <BannerDua />
  )
}


function BannerDua() {
  return (
    <div className='flex justify-center mt-4 pb-16 lg:pb-0'>
      <div className='relative bg-red-200 w-[95%] lg:w-min lg:h-[400px] aspect-6/2 rounded-4xl'>
        <Image src="/image/hero/bazar.png" fill alt="hero" className='rounded' />
      </div>
    </div>
  );
}

function Banner() {
  return (
    <>
      {/* <Image src="/image/hero/hero-mobile.png" fill alt="hero" /> */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 to-blue-50 py-12 md:py-16">
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            {/* Left Column - Text and CTA */}
            <div className="text-center lg:text-left">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 md:text-4xl lg:text-5xl">
                Welcome to School Bazaar
              </h1>
              <p className="mt-4 text-lg text-gray-600 md:text-xl">
                Discover delicious snacks and treats made by our talented 12th-grade students. Support your classmates
                while enjoying amazing food!
              </p>

              <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8">
                  Browse Products
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 bg-transparent"
                >
                  View All Stands
                </Button>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span>12th Grade Sellers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                    <span>10th-12th Grade Buyers</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="rounded-lg bg-white/60 p-4 backdrop-blur-sm text-center">
                  <div className="text-2xl font-bold text-emerald-600">10</div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div className="rounded-lg bg-white/60 p-4 backdrop-blur-sm text-center">
                  <div className="text-2xl font-bold text-emerald-600">5</div>
                  <div className="text-sm text-gray-600">Categories</div>
                </div>
                <div className="rounded-lg bg-white/60 p-4 backdrop-blur-sm text-center">
                  <div className="text-2xl font-bold text-emerald-600">3</div>
                  <div className="text-sm text-gray-600">Stands</div>
                </div>
              </div>
            </div>

            {/* Right Column - Hero Image */}
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30">
                <Image
                  src="/placeholder.svg?height=600&width=600"
                  alt="Students at school bazaar selling snacks"
                  width={600}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-emerald-200/50 blur-xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-blue-200/50 blur-xl" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero