import React from 'react'
import { FaSquare } from 'react-icons/fa'
import SalesCard from './SalesCard'

const OnsalesSection = () => {
  return (
    <section className='pt-7 space-y-2 p-5 mt-5'>
          <div className='flex flex-col text-center'> 
            <p className='font-m text-slate-700'>Summer Collection</p>
           <p className='font-bold text-4xl'>Popular T-Shirts</p>
          </div>
    
    <div className='grid lg:grid-cols-4 grid-cols-1'>
       <SalesCard img='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-05-a-300x366.jpg' sex='MEN' name='T-Shirt Name 4' price='$33-45' />
       <SalesCard img='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-03-a-300x366.jpg' sex='MEN' name='T-Shirt Name 1' price='$21-56' />
       <SalesCard img='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-08-a-300x366.jpg' sex='WOMEN' name='T-Shirt Name 3' price='$41-30' />
       <SalesCard img='https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-01-a-300x366.jpg' sex='WOMEN' name='T-Shirt Name 9' price='$3-80' />
    </div>
    
      
    </section>
  )
}

export default OnsalesSection