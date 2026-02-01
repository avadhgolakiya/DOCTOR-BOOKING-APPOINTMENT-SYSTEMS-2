import React from 'react'
import { assets } from '../assets/assets_frontend/assets';
import '../root.css'

const Header = () => {
  return (
    <div className='relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-2xl mx-4 lg:mx-8 my-8'>
      <div className='absolute inset-0 bg-black/10'></div>
      <div className='relative flex flex-col lg:flex-row items-center'>
        {/* Content Section */}
        <div className='flex-1 px-8 lg:px-12 py-12 lg:py-16 text-center lg:text-left'>
          <div className='max-w-2xl mx-auto lg:mx-0'>
            <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight'>
              Book Appointment<br />
              <span className='text-blue-200'>With Trusted Doctors</span>
            </h1>
            
            <div className='flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8'>
              <img 
                src={assets.group_profiles} 
                alt="group_images" 
                className='w-32 h-auto'
              />
              <p className='text-blue-100 text-lg max-w-md'>
                Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free
              </p>
            </div>
            
            <a 
              href="#speciality" 
              className='inline-flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-full text-base font-semibold hover:bg-blue-50 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl'
            >
              Book Appointment
              <img className='w-5' src={assets.arrow_icon} alt="arrow" />
            </a>
          </div>
        </div>
        
        {/* Image Section */}
        <div className='flex-1 lg:w-1/2'>
          <div className='relative h-64 lg:h-auto'>
            <img 
              className='w-full h-full object-cover lg:rounded-r-2xl' 
              src={assets.header_img} 
              alt="Healthcare"
            />
            <div className='absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent lg:hidden'></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header
