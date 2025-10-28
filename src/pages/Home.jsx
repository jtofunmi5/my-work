import React, { lazy, Suspense } from 'react'
import Navbar from '../components/Navbar';
// import SummerCollection from '../components/SummerCollection';
import BaseSection from '../components/BaseSection';
import OnsalesSection from '../components/OnsalesSection';
import Spinner from '../components/Spinner';

const HeroSection = lazy(
  () => 
    new Promise((resolve) => {
       setTimeout(() => {
          resolve(import("../components/HeroSection"));
       }, 10000);
         })
     );

    const SummerCollection = lazy(
  () => 
    new Promise((resolve) => {
       setTimeout(() => {
          resolve(import("../components/SummerCollection"));
       }, 5000);
         })
     );


const Home = () => {
  return (
    <div>
      <Navbar />
      <Suspense fallback={<Spinner />}>
       <HeroSection />
      </Suspense>

      <Suspense>
      <SummerCollection />
      </Suspense>
       
       <BaseSection />
       <OnsalesSection />
    </div>
  )
};

export default Home;