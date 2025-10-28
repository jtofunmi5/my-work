import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { BiStar } from 'react-icons/bi';
import { Link } from 'react-router-dom';


const BuyTshirt = () => {
const [products, setProducts] = useState([]);

  const getProduct = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/Products");
      console.log(response.data);
      setProducts(response.data);
    } catch (error) {
      console.error("Error", error);
    }
  };
   useEffect(() => { 
    getProduct();
   }, []);

  return (
    <section className='grid grid-cols-4 gap-4 space-y-10 p-5'>
      {products.map((p, index) => (
        <Link to={`/products/${p.id}`} key={p.id}>
    <div 
        key={index}
        className='max-w-sm bg-white rounded-2xl overflow-hidden shadow-lg'>
          
        <img className='w-full h-64 object-fill'
         src={p.image} alt={p.image}/>
       <div className='p-4 space-y-4 '>
        <p className='text-xs font-semibold'>{p.category}</p>
        <p className='text-xl text-gray-500 uppercase mb-2 font-semibold line-clamp-2'>{p.title}</p>
        <p className='line-clamp-2'>{p.description}</p>

        
      <div className='flex items-center justify-between'>
        <p className='text-blue-500 font-semibold'>${p.price}</p>
        <div className='flex items-center gap-2'>
          <BiStar className='text-yellow-500'/>
          <span>{p.rating.rate}</span>
          <span>({p.rating.count})</span>
        </div>
        </div>
        <button className='w-full bg-yellow-500 border border-blue-600 rounded-xl p-2'>
          Add to Cart</button>
        
       </div>
      </div>
      </Link>
      ))}
      
    </section>
  )
};

export default BuyTshirt