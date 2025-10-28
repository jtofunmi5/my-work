import axios from 'axios';
import React, { useEffect, useState } from 'react'


const Women = () => {
const [products, setProducts] = useState([]);

const getProduct = async () => {
  try{
    const response = await axios.get("https://dummyjson.com/products");
    console.log(response.data)
    setProducts(response.data.posts);
  } catch (error) {
    console.error("Error", error);
  }
};
   useEffect(() => {
    getProduct();
   }, []);


  return (
  <>
  {products.map((p, index) => (
  <div 
    key={index}>
      <img src={p.img} alt={img} /> 
    <p>{p.availabilityStatus}</p>
    <p>{p.brand}</p>
    <p>{category}</p>
    <p>{dimension}</p>
    <p>{discountPercentage}</p>
    <p>{price}</p>
    <p>{discount}</p>
    <p>{stock}</p>
    <p>{tags}</p>
    <p>{shippingInformation}</p>
    <p>{warrantyInformatio}</p>
    <p>{reviews}</p>
  </div>


  ))};
 
  </>
  )
};

export default Women;




  