import React from 'react'

const BaseSection = () => {
  return (
<div className='flex justify-center gap-10 mt-9'>
    <div className='w-[400px] space-y-4'>
        <div className='w-full'> 
             <img src='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/collection-02.jpg' alt='logo' />
        </div>
       
       <div className='text-center'>
        <span>Men</span>
        <h1 className='text-3xl font-bold'>The base collection - ideal every day.</h1>
        <button className='bg-black text-white pl-6 pr-6 p-2 mt-5'>shop Now</button>
       </div>
        
    </div>

    <div>
        <img src='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/collection-02.jpg' alt='logo' />
    </div>

 </div>

    
  )
}

export default BaseSection