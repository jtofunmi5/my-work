import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import BuyTshirt from './pages/BuyTshirt'
import Men from './pages/Men'
import Women from './pages/Women'
import Contact from './pages/Contact'
import Counter from './pages/Counter'
import { Route, Router, Routes } from 'react-router-dom'
import ProductPage from './pages/ProductPage'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<Contact />} />
        <Route path='counter' element={<Counter />} />
        <Route path='buy' element={<BuyTshirt />} />
        <Route path="products/:id" element={<ProductPage />} />
        <Route path='men' element={<Men />} />
        <Route path='women' element={<Women />} />
      
        
      </Routes>
    </div>
  )
}

export default App
