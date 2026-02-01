import React from 'react'
import {useState} from 'react'
import {assets} from '../assets/assets_frontend/assets'
const Footer = () => {
  return (
    <div className='lg:mx-10 sm:w-[100%]'>
        <div className='flex flex-wrap flex-row gap-14 my-10 mt-40 text-sm justify-between'>
            <div className='lg:w-[40%] w-[100%] '>
              <img className='mb-5 w-40' src={assets.logo} alt="" />
              <p className='w-full text-gray-400 leading-6'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            </div>
            <div className='lg:w-[20%] w-full'>
              <p className='uppercase text-xl font-medium mb-5 text-gray-200'>Company</p>
              <ul className='flex flex-col gap-2 text-gray-400'>
                <li className='hover:text-blue-400 cursor-pointer transition-colors'>Home</li>
                <li className='hover:text-blue-400 cursor-pointer transition-colors'>About us</li>
                <li className='hover:text-blue-400 cursor-pointer transition-colors'>Contact us</li>
                <li className='hover:text-blue-400 cursor-pointer transition-colors'>Privacy policy</li> 
              </ul>
            </div>
            <div className='lg:w-[20%] w-full'>
            <p className='uppercase text-xl font-medium mb-5 text-gray-200'>Get in Touch</p>
                      <ul className='flex flex-col gap-2 text-gray-400'>
                        <li>+1 443-546-2524</li>
                        <li>avadhgolakiya88@gmail.com</li>
                      </ul>
            </div>
        </div>

        <div>
              <hr className='border-gray-700' />
              <p className='py-5 text-sm text-center text-gray-400'>Copyright ©  {new Date().getFullYear()}  Avadh Golakiya - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer
