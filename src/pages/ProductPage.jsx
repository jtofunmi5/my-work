import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Spinner from '../components/Spinner';

const ProductPage = () => {
    const { id } = useParams();
    const [products, setProducts] = useState([null]);
    

    useEffect(() => {
      axios
      .get(`https://fakestoreapi.com/Products/${id}`)
      .then((response) => setProducts(response.data))
      .catch((error) => console.error(error));
    }, [id] );

    if (!products) return <Spinner />   

  return (
    <>
    <div className='p-6 max-w-xl mx-auto'>
    <img className='w-40 h-40 object-contain mx-auto'
          src={products.image}
          alt={products.title}/>

        <span className='text-2xl font-bold mt-4'>{products.category}</span>
        <h1 className='mt-2 text-gray-600'>{products.title}</h1>
        <p className='text-green-700 mt-4 text-xl'>${products.price}</p>
        <span className='mt-2 text-sm text-gray-500'>{products.description}</span>         
    </div>
    </>
  )
  };   

export default ProductPage