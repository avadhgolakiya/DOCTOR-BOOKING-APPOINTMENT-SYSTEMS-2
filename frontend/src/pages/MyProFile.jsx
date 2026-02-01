import React from 'react'
import {useState,useContext,useEffect} from 'react'
import {AppContext} from '../context/AppContext'
import {assets} from '../assets/assets_frontend/assets'
import {toast} from 'react-toastify'
import axios from 'axios'

const MyProFile = () => {
    const {userData,setUserData,token, backendUrl,loadUserProfileDataFromApi} = useContext(AppContext)
    const [isEdit,setIsEdit] = useState(false)
    const [image,setImage] = useState(false)
    
    const updateUserData = async () => {
        try {
            // Validate phone number
            if (!userData.phone || userData.phone.trim() === '' || userData.phone === '000000') {
                toast.error('Please enter a valid phone number')
                return
            }
            
            // Basic phone number validation (should be at least 10 digits)
            const phoneDigits = userData.phone.replace(/\D/g, '')
            if (phoneDigits.length < 10) {
                toast.error('Please enter a valid phone number (at least 10 digits)')
                return
            }
            
            const formData = new FormData()
            formData.append('name',userData.name)
            formData.append('phone',userData.phone)
            formData.append('address',JSON.stringify(userData.address))
            formData.append('gender',userData.gender)
            formData.append('dob',userData.dob)
            image && formData.append('image', image)

            const {data} = await axios.post(backendUrl + '/api/user/update-profile',formData,{headers:{token}})

            if(data.success){
                toast.success(data.message)
                loadUserProfileDataFromApi()
                setIsEdit(false)
                setImage(false)
            }
            else{
                toast.error(data.message)  
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }
    
  return userData &&(
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4'>
      <div className='max-w-4xl mx-auto'>
        {/* Header Card */}
        <div className='bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-6'>
          <div className='h-32 bg-gradient-to-r from-blue-600 to-indigo-600'></div>
          
          <div className='px-6 pb-6'>
            {/* Profile Picture Section */}
            <div className='flex flex-col md:flex-row md:items-end -mt-16 mb-6'>
              <div className='relative'>
                {
                  isEdit ? (
                    <label htmlFor="image" className='cursor-pointer'>
                      <div className='relative inline-block'>
                        <img
                          className='w-32 h-32 rounded-full border-4 border-gray-800 shadow-lg object-cover'
                          src={image ? URL.createObjectURL(image) : userData.image}
                          alt="Profile Preview"
                        />
                        <div className='absolute bottom-0 right-0 bg-blue-600 rounded-full p-2 shadow-lg hover:bg-blue-700 transition-colors'>
                          <img className='w-6 h-6' src={assets.upload_icon} alt="Upload Icon" />
                        </div>
                      </div>
                      <input 
                        onChange={(e) => setImage(e.target.files[0])} 
                        type="file" 
                        id='image' 
                        accept="image/*"
                        className='hidden' 
                      />
                    </label>
                  ) : (
                    <img 
                      className='w-32 h-32 rounded-full border-4 border-gray-800 shadow-lg object-cover' 
                      src={userData.image} 
                      alt="User Profile" 
                    />
                  )
                }
              </div>
              
              <div className='md:ml-6 mt-4 md:mt-0 mb-4 md:mb-0'>
                {
                  isEdit ? (
                    <input 
                      className='bg-gray-700 text-3xl font-bold text-gray-200 border-b-2 border-blue-400 focus:outline-none focus:border-blue-500 px-2 py-1 max-w-md' 
                      type='text' 
                      value={userData.name} 
                      onChange={e=>setUserData(prev=>( {...prev,name:e.target.value}))}
                    />
                  ) : (
                    <h1 className='font-bold text-3xl text-gray-200'>{userData.name}</h1>
                  )
                }
                <p className='text-gray-400 mt-1'>{userData.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Card */}
        <div className='bg-gray-800 rounded-2xl shadow-xl overflow-hidden'>
          <div className='p-6 md:p-8'>
            
            {/* Contact Information Section */}
            <div className='mb-8'>
              <div className='flex items-center mb-4'>
                <div className='w-1 h-8 bg-blue-400 rounded-full mr-3'></div>
                <h2 className='text-xl font-bold text-gray-200 uppercase tracking-wide'>Contact Information</h2>
              </div>
              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Email Field */}
                <div className='bg-gray-700 rounded-lg p-4 border border-gray-600'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2'>
                    📧 Email Address
                  </label>
                  <p className='text-blue-400 font-medium'>{userData.email}</p>
                  <p className='text-xs text-gray-400 mt-1'>Email cannot be changed</p>
                </div>

                {/* Phone Field */}
                <div className='bg-gray-700 rounded-lg p-4 border border-gray-600'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2'>
                    📱 Phone Number
                  </label>
                  {
                    isEdit ? (
                      <div>
                        <input 
                          className='w-full bg-gray-600 border-2 border-blue-500 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-800 text-gray-100 placeholder-gray-400' 
                          type='tel' 
                          placeholder='Enter phone number (e.g., +91 9727153071)'
                          value={userData.phone} 
                          onChange={e=>setUserData(prev=>( {...prev,phone:e.target.value}))}
                        />
                        <p className='text-xs text-gray-400 mt-1'>
                          Include country code (e.g., +91 for India)
                        </p>
                      </div>
                    ) : (
                      <p className={`text-lg font-medium ${userData.phone && userData.phone !== '000000' ? 'text-blue-400' : 'text-gray-500'}`}>
                        {userData.phone && userData.phone !== '000000' ? userData.phone : 'Not provided'}
                      </p>
                    )
                  }
                </div>
              </div>
            </div>

            {/* Basic Information Section */}
            <div className='mb-8'>
              <div className='flex items-center mb-4'>
                <div className='w-1 h-8 bg-indigo-400 rounded-full mr-3'></div>
                <h2 className='text-xl font-bold text-gray-200 uppercase tracking-wide'>Basic Information</h2>
              </div>
              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Gender Field */}
                <div className='bg-gray-700 rounded-lg p-4 border border-gray-600'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2'>
                    👤 Gender
                  </label>
                  {
                    isEdit ? (
                      <select 
                        className='w-full bg-gray-600 border-2 border-indigo-500 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-800 text-gray-100' 
                        onChange={(e)=>setUserData(prev=>({...prev,gender:e.target.value}))} 
                        value={userData.gender}
                      >
                        <option value="Not selected" className='bg-gray-600'>Not selected</option>
                        <option value="Male" className='bg-gray-600'>Male</option>
                        <option value="Female" className='bg-gray-600'>Female</option>
                        <option value="Other" className='bg-gray-600'>Other</option>
                      </select>
                    ) : (
                      <p className='text-gray-300 font-medium'>{userData.gender}</p>
                    )
                  }
                </div>

                {/* Date of Birth Field */}
                <div className='bg-gray-700 rounded-lg p-4 border border-gray-600'>
                  <label className='block text-sm font-semibold text-gray-300 mb-2'>
                    🎂 Date of Birth
                  </label>
                  {
                    isEdit ? (
                      <input 
                        type="date" 
                        className='w-full bg-gray-600 border-2 border-indigo-500 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-800 text-gray-100' 
                        onChange={(e)=>setUserData(prev=>({...prev,dob:e.target.value}))} 
                        value={userData.dob}
                      />
                    ) : (
                      <p className='text-gray-300 font-medium'>{userData.dob !== 'Not Selected' ? userData.dob : 'Not provided'}</p>
                    )
                  }
                </div>
              </div>
            </div>

            {/* Address Section (if exists) */}
            {userData.address && (
              <div className='mb-8'>
                <div className='flex items-center mb-4'>
                  <div className='w-1 h-8 bg-purple-400 rounded-full mr-3'></div>
                  <h2 className='text-xl font-bold text-gray-200 uppercase tracking-wide'>Address</h2>
                </div>
                
                <div className='bg-gray-700 rounded-lg p-4 border border-gray-600'>
                  <p className='text-gray-300'>
                    {userData.address.line1 || 'Not provided'}
                    {userData.address.line2 && `, ${userData.address.line2}`}
                  </p>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-700'>
              {
                isEdit ? (
                  <>
                    <button 
                      className='flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' 
                      onClick={updateUserData}
                    >
                      💾 Save Changes
                    </button>
                    <button 
                      className='flex-1 bg-gray-600 text-gray-200 px-8 py-3 rounded-full font-semibold hover:bg-gray-500 transition-all duration-300' 
                      onClick={() => {
                        setIsEdit(false)
                        setImage(false)
                        loadUserProfileDataFromApi()
                      }}
                    >
                      ✖️ Cancel
                    </button>
                  </>
                ) : (
                  <button 
                    className='flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5' 
                    onClick={()=>setIsEdit(true)}
                  >
                    ✏️ Edit Profile
                  </button>
                )
              }
            </div>

            {/* Info Banner */}
            {!isEdit && (!userData.phone || userData.phone === '000000') && (
              <div className='mt-6 bg-yellow-900/30 border-l-4 border-yellow-500 p-4 rounded-lg'>
                <div className='flex items-start'>
                  <div className='flex-shrink-0'>
                    <span className='text-2xl'>⚠️</span>
                  </div>
                  <div className='ml-3'>
                    <p className='text-sm text-yellow-300'>
                      <strong>Phone number not set!</strong> Please add your phone number to receive WhatsApp and SMS notifications for appointments.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  ) 
}

export default MyProFile
