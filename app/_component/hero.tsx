"use client"

import Image from 'next/image'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from 'embla-carousel-autoplay';
import { usePromoContext } from '@/components/promo-context';

const Hero = () => {
  return (
    <div className='flex justify-center mt-4 pb-16 lg:pb-0'>
      <CarouselBanner />
    </div>
  )
}


function CarouselBanner() {
  const SlideHero = ["hero-1.png", "hero-2.jpg", "hero-3.jpg"];
  const {isPlaySlideHero} = usePromoContext();
  return (

    <Carousel className="w-full max-w-6xl"
      opts={{
        align: "start",
        loop: true,
        duration: 70,
        active:isPlaySlideHero
      }}
      plugins={[
        Autoplay({
          delay: 5000,
        }),
      ]}
    >
      <CarouselContent>
        {SlideHero.map((image, index) => (
          <CarouselItem key={index}>
            <div className='relative w-full lg:w-min lg:h-[400px] aspect-6/2 rounded-4xl'>
              <Image src={`/image/hero/${image}`} fill alt="hero" className='rounded mx-auto' />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className='ml-14 opacity-70' />
      <CarouselNext className='mr-14 opacity-70' />
    </Carousel>
  )
}

export default Hero