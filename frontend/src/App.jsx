import { useState } from 'react'
import Home from './home/home'
import {Route, Routes} from 'react-router-dom';
import PremiumBook from './premiumBooks/PremiumBook';

function App() {
  return (
       <>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/premiumBooks" element={<PremiumBook/>} />
        </Routes>
       </>
  )
}

export default App
