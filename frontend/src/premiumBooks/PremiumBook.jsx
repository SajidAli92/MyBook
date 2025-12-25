import React from 'react'
import Navbar from './../components/Navbar';
import PremiumBooks from '../components/PremiumBooks';
import Footer from '../components/Footer';


function PremiumBook() {
  return (
    <div>
      <>
      <Navbar/>
      <div className='min-h-screen'>
             <PremiumBooks/> 
      </div>
      <Footer/>
      </>
    </div>
  )
}

export default PremiumBook
