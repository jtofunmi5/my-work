import React from 'react'

const HeroSection = () => {
  return (
    <div className='p-5 lg:p-20'>
    
<section className=' flex flex-col space-y-10 lg:flex-row justify-between bg-pink-100 items-center'>
    <div className=' space-y-5 pl-10'>
       <p>Women</p> 
       <p className='text-5xl font-bold'>Slick. Modern</p>
       <p className='text-4xl font-bold'>Awesome</p>  
       <button className='bg-black text-white p-3 pl-5 pr-5'>
        shop collection</button>
    </div>  
           

  <div className=''>
    <img  src='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/hero.png' alt='logo' />
  </div>
</section>
</div>
  )
}

export default HeroSection