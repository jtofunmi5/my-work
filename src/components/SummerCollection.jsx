import React from 'react'
import { BiSquare } from 'react-icons/bi'
import { BsSquare } from 'react-icons/bs'
import { FaSquare } from 'react-icons/fa'

const sales = [
  {
    img: "https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-09-a-300x366.jpg",
    sex: "MEN",
    name: "T-SHIRT NAME 10",
    price: "$43.00-$36.00",
  },
 {
    img: "https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-10-a-300x366.jpg",
    sex: "MEN",
    name: "T-SHIRT NAME 10",
    price: "$53.00-$36.00"
  },
 {
    img: "https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-06-a-300x366.jpg",
    sex: "WOMEN",
    name: "T-SHIRT NAME 10",
    price: "$63.00-$36.00"
  },
 {
    img: "https://websitedemos.net/t-shirts-store-04/wp-content/uploads/sites/1115/2022/07/product-08-a-300x366.jpg",
    sex: "WOMEN",
    name: "T-SHIRT NAME 10",
    price: "$13.00-$36.00"
  },

]

const SummerCollection = () => {
  return (
    <section className='pt-7 space-y-2 p-5'>
      <div className='flex flex-col text-center'> 
        <p className='font-m text-slate-700'>Summer Collection</p>
       <p className='font-bold text-4xl'>Popular T-Shirts</p>
      </div>

<div className='grid lg:grid-cols-4 grid-cols-1'>
   {sales.map((s, index) => (
<article key={index}
   className='pt-10 space-y-3'>
    <div>
      <img src={s.img} alt='logo' />
    </div>
 
 <div className='pl-4 space-y-3'>
    <div className='space-y-3'>
        <p className='text-xs'>{s.sex}</p>
        <p className='font-bold text-xl'>{s.name}</p>
        <p className='text-slate-400 font-semibold text-sm'>{s.price}</p>
      </div>
        

        <div className='flex space-x-3 items-center'>
          <FaSquare className='text-2xl'  />
          <FaSquare className='text-purple-200 text-2xl' />
          <FaSquare className='text-white text-xl border-[1px] border-black'  />
        </div>

        <div className='space-x-3'> 
          <span className='border-[1.2px] p-[2px] text-xs text-slate-600'>XS</span>
          <span className='border-[1.2px] p-[2px] text-xs text-slate-600'>S</span>
          <span className='border-[1.2px] p-[2px] text-xs text-slate-600'>M</span>
          <span className='border-[1.2px] p-[2px] text-xs text-slate-600'>L</span>
          <span className='border-[1.2px] p-[2px] text-xs text-slate-600'>XL</span>
        </div>
 </div>
        
      
 </article>
  ))}
</div>

  
</section>
  );
}

export default SummerCollection