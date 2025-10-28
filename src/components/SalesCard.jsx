import React from 'react'
import { FaSquare } from 'react-icons/fa'

const SalesCard = ({img, sex, name, price}) => {
  return (
    <article
       className='pt-10 space-y-3'>
        <div>
          <img src={img}  />
        </div>
     
     <div className='pl-4 space-y-3'>
        <div className='space-y-3'>
            <p className='text-xs'>{sex}</p>
            <p className='font-bold text-xl'>{name}</p>
            <p className='text-slate-400 font-semibold text-sm'>{price}</p>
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
  )
}

export default SalesCard