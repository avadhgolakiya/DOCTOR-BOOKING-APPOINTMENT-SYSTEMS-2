import React from 'react'
import {assets} from '../assets/assets_frontend/assets'

const Contact = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4'>
      <div className='max-w-6xl mx-auto'>
          <div className='text-center text-2xl pt-10'>
            <p className='text-gray-200 uppercase font-semibold'>Contact Us</p>
          </div>
          <div className='my-10 flex flex-col justify-center lg:flex-row gap-10 mb-28 text-sm'>
            <img className='w-full lg:max-w-[360px] rounded-xl shadow-lg' src={assets.contact_image} alt="Contact" />

            <div className='flex flex-col justify-center items-start gap-6'>
              <p className='uppercase font-semibold text-lg text-gray-200'>Our Office</p>
              <p className='text-gray-400'>54709 Willms Station <br /> Suite 350, Washington, USA </p>
              <p className='text-gray-400'>Tel: (415) 555‑0132</p>
              <p className='text-gray-400'>Email: greatstackdev@gmail.com</p>
              <p className='uppercase font-semibold text-lg text-gray-200'>Careers at PRESCRIPTO</p>
              <p className='text-gray-400'>Learn more about our teams and job openings.</p>
              <button className='border border-gray-600 bg-gray-800 text-gray-200 px-8 py-4 text-sm hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all duration-500 rounded-lg'>
                Explore Jobs
              </button>
            </div>

          </div>
      </div>
    </div>
  )
}

export default Contact
