
import AOS from "aos";
import React, { useState } from 'react'
import { FaMinus, FaSearch, FaShoppingBasket, FaTimes } from 'react-icons/fa';
import { IoMenuOutline } from 'react-icons/io5';
import { Link } from "react-router-dom";


const Navbar = () => {
   const [mobilenav, setMobilenav] = useState(false)


  //  useEffect(() => {
  //   AOS.init();
  // }, []);

   const toggleNavbar = () => {
      setMobilenav(!mobilenav);
   };


  return (
    <>
    <nav className='flex justify-between p-10 items-center shadow-md'>
    <ul className='hidden lg:flex text-xs font-semibold space gap-4'>
      <Link to="buy">
      <li>PRODUCTS</li>
      </Link>

      <Link to="women">
      <li>WOMEN</li>
      </Link>

       <Link to="men">
       <li>MEN</li>
       </Link>

      <Link to="/about">
      <li>ABOUT</li>
      </Link>

      <Link to="/counter">
      <li>COUNTER</li>
      </Link>

      <Link to="/contact">
      <li>CONTACT</li>
      </Link>
      
    </ul>

    <div className='text-center'>
      <p className='font-bold text-2xl'>
        T-SHIRTS</p>
      
      <p className='text-gray-400'>
           s  t o r  e</p>
    </div>

    <div className='gap-10 pr-5 flex items-center'> 
      <FaSearch />
      <p>$0.00</p>
      <FaShoppingBasket /> 
      <button className='lg:block hidden'>Log In</button> 
      {mobilenav ? (
        <FaTimes onClick={toggleNavbar} 
        className='lg:hidden block  text-3xl z-50'/>
      ) : (
      <IoMenuOutline onClick={toggleNavbar} 
       className='lg:hidden block  text-3xl z-50'/>
        )}
      </div>
  </nav>
  
 {mobilenav && (
  <aside className='flex flex-col space-y-3 lg:hidden p-5 py-12 bg-white shadow-sm w-[70%]  absolute right-4 top-0' 
  data-aos="fade-left"
    data-aos-duration="1000"
    >
    
    <ul className='space-y-6'>
      <li>BUY T-SHIRTS</li>
      <li>WOMEN</li>
      <li>MEN</li>
      <li>ABOUT</li>
      <li>CONTACT</li>
    </ul>
    <button className='border-2 border-black-500 p-2  rounded-xl bg-blue-200 hover:bg-green-600 hover:text-white transition-all duration-500 active:bg-red-700'>Log In</button>
    <button className='border-2 border-black-800 p-2  rounded-xl bg-blue-200 hover:bg-green-600 hover:text-white'>Sign Up</button>
</aside>
)};
  
  
</>
  )};

export default Navbar;