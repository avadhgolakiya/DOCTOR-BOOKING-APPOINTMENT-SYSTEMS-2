import React from 'react'
import {useNavigate} from 'react-router-dom'
import {useContext} from 'react'
import {AppContext} from '../context/AppContext.jsx'

const TopDoctors = () => {
  const navigate = useNavigate()
  const {doctors} = useContext(AppContext)
  return (
    <div className='py-12 px-4 lg:px-8'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-12'>
          <h1 className='text-4xl font-bold text-gray-200 mb-4'>Top Doctors to Book</h1>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Simply browse through our extensive list of trusted doctors and book your appointment with ease.
          </p>
        </div>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-10'>
          {doctors.slice(0,10).map((data) => (
            <div 
              onClick={() => {
                navigate(`/appoinments/${data._id}`)
                scrollTo(0, 0)
              }} 
              key={data._id} 
              className='bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2 border border-gray-700'
            >
              <div className='relative h-64 overflow-hidden'>
                <img 
                  className='w-full h-full object-cover transition-transform duration-300 hover:scale-110' 
                  src={data.image} 
                  alt={data.name}
                />
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm ${
                  data.available 
                    ? 'bg-green-500/90 text-white' 
                    : 'bg-red-500/90 text-white'
                }`}>
                  {data.available ? '✓ Available' : '✗ Busy'}
                </div>
              </div>
              
              <div className='p-6'>
                <h3 className='text-xl font-bold text-gray-200 mb-1'>{data.name}</h3>
                <p className='text-blue-400 font-medium mb-3'>{data.speciality}</p>
                <div className='flex items-center justify-between'>
                  <span className='text-sm text-gray-400'>{data.experience}</span>
                  <span className='text-lg font-bold text-gray-200'>${data.fees}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className='text-center'>
          <button 
            onClick={() => {
              navigate('/doctors')
              scrollTo(0, 0)
            }} 
            className='bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-12 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
          >
            View All Doctors
          </button>
        </div>
      </div>
    </div>
  )
}

export default TopDoctors
