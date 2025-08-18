import Image from 'next/image'

const Hero = () => {
  return (
      <Banner />
  )
}


function Banner() {
  return (
    <div className='flex justify-center mt-4 pb-16 lg:pb-0'>
      <div className='relative w-[95%] lg:w-min lg:h-[400px] aspect-6/2 rounded-4xl'>
        <Image src="/image/hero/bazar.png" fill alt="hero" className='rounded' />
      </div>
    </div>
  );
}

export default Hero