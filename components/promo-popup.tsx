"use client"; // Komponen ini perlu berjalan di sisi klien

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


import Autoplay from 'embla-carousel-autoplay';
import { usePromoContext } from "./promo-context";

export function PromoPopup() {
    const { isPopupOpen, closePopup } = usePromoContext();


  return (
    <Dialog open={isPopupOpen} onOpenChange={(open) => !open && closePopup()}>
      <DialogContent className="max-w-[425px] lg:max-w-[800px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            🔥 Promo Spesial <span className="text-red-500">Hanya untuk 10 orang Pertama</span> ! 🔥
          </DialogTitle>
          <DialogDescription className="text-center" aria-readonly>
          </DialogDescription>
        </DialogHeader>
        <div className="my-4">
          <CarouselBanner />
        </div>
        <DialogFooter>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


function CarouselBanner() {
  const SlideHero = ["bundle1.jpg", "bundle2.jpg"];
  return (

    <Carousel className="w-full"
      opts={{
        align: "start",
        loop: true,
        duration: 70,
      }}
      plugins={[
        Autoplay({
          delay: 4000,
        }),
      ]}
    >
      <CarouselContent>
        {SlideHero.map((image, index) => (
          <CarouselItem key={index}>
            {/* <div className='relative w-full lg:w-min lg:h-[400px] aspect-square rounded-4xl'> */}
              <Image src={`/image/promo/${image}`} width={600} height={600} alt="hero" className='rounded mx-auto' />
            {/* </div> */}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className='ml-14 opacity-70' />
      <CarouselNext className='mr-14 opacity-70' />
    </Carousel>
  )
}