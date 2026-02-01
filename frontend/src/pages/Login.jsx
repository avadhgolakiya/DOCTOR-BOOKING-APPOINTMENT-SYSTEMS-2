import React, { useState, useContext,useEffect } from 'react'
import { useFormik } from 'formik'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import { toast } from 'react-toastify'


const Login = () => {
  const [state, setState] = useState('Sign-up')
  const [showPhoneModal, setShowPhoneModal] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [isUpdatingPhone, setIsUpdatingPhone] = useState(false)
  const navigate = useNavigate()
  const { backendUrl, token, setToken, loadUserProfileDataFromApi, userData } = useContext(AppContext)


  const { handleSubmit, handleChange, values } = useFormik({
    initialValues: {
      names: '',
      password: '',
      email: '',
    },
    onSubmit: async (values, { resetForm }) => {
      try {
        if (state === 'Sign-up') {
          const { data } = await axios.post(backendUrl + '/api/user/register', {
            name: values.names,
            password: values.password,
            email: values.email
          })
          if (data.success) {
            localStorage.setItem('token', data.token)
            setToken(data.token)
          } else {
            toast.error(data.message)
          }
        } else {
          const { data } = await axios.post(backendUrl + '/api/user/login', {
            password: values.password,
            email: values.email
          })
          if (data.success) {
            localStorage.setItem('dToken', data.token)
            setToken(data.token)
            // Check if user has phone number after login
            setTimeout(() => {
              checkPhoneNumber(data.token)
            }, 500)
          } else {
            toast.error(data.message)
          }
        }
      } catch (error) {
        toast.error(error.message)
      }
      resetForm()
    }
  })
  const navigateToForget = ()  =>{
      navigate('/forgot/password')
  }

  const checkPhoneNumber = async (userToken) => {
    try {
      const { data } = await axios.get(backendUrl + '/api/user/get-profile', {
        headers: { token: userToken }
      })
      if (data.success && data.userData) {
        const phone = data.userData.phone
        if (!phone || phone === '000000' || phone.trim() === '') {
          setShowPhoneModal(true)
        }
      }
    } catch (error) {
      console.error('Error checking phone number:', error)
    }
  }

  const updatePhoneNumber = async () => {
    if (!phoneNumber || phoneNumber.trim() === '') {
      toast.error('Please enter a valid phone number')
      return
    }

    // Basic validation - at least 10 digits
    const phoneDigits = phoneNumber.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      toast.error('Please enter a valid phone number (at least 10 digits)')
      return
    }

    setIsUpdatingPhone(true)
    try {
      const currentToken = localStorage.getItem('dToken') || token
      const { data: profileData } = await axios.get(backendUrl + '/api/user/get-profile', {
        headers: { token: currentToken }
      })

      if (profileData.success) {
        const formData = new FormData()
        formData.append('name', profileData.userData.name)
        formData.append('phone', phoneNumber)
        formData.append('address', JSON.stringify(profileData.userData.address || { line1: '', line2: '' }))
        formData.append('gender', profileData.userData.gender || 'Not selected')
        formData.append('dob', profileData.userData.dob || 'Not Selected')

        const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, {
          headers: { token: currentToken }
        })

        if (data.success) {
          toast.success('Phone number added successfully!')
          setShowPhoneModal(false)
          setPhoneNumber('')
          loadUserProfileDataFromApi()
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      console.error('Error updating phone number:', error)
      toast.error('Failed to update phone number')
    } finally {
      setIsUpdatingPhone(false)
    }
  }

  useEffect(()=>{
      if(token){
          navigate('/')
      }
  },[token])
  
  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center py-12 px-4'>
      <div className='w-full max-w-md'>
        <div className='bg-gray-800 rounded-2xl shadow-2xl overflow-hidden'>
          {/* Header with gradient */}
          <div className='bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center'>
            <div className='w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4'>
              <span className='text-4xl'>👨‍⚕️</span>
            </div>
            <h1 className='text-3xl font-bold text-white mb-2'>
              {state === 'Sign-up' ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className='text-blue-100'>
              {state === 'Sign-up' ? 'Join us to book appointments' : 'Login to continue'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className='p-8'>
            {state === 'Sign-up' && (
              <div className='mb-6'>
                <label className='block text-sm font-semibold text-gray-300 mb-2'>
                  Full Name
                </label>
                <input 
                  className='w-full border-2 border-gray-600 rounded-lg px-4 py-3 bg-gray-700 text-gray-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-800 transition-all' 
                  type="text" 
                  name='names' 
                  onChange={handleChange} 
                  value={values.names}
                  placeholder='Enter your full name'
                />
              </div>
            )}

            <div className='mb-6'>
              <label className='block text-sm font-semibold text-gray-300 mb-2'>
                Email Address
              </label>
              <input 
                className='w-full border-2 border-gray-600 rounded-lg px-4 py-3 bg-gray-700 text-gray-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-800 transition-all' 
                type='email' 
                name='email' 
                onChange={handleChange} 
                value={values.email}
                placeholder='Enter your email'
              />
            </div>

            <div className='mb-6'>
              <label className='block text-sm font-semibold text-gray-300 mb-2'>
                Password
              </label>
              <input 
                className='w-full border-2 border-gray-600 rounded-lg px-4 py-3 bg-gray-700 text-gray-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-800 transition-all' 
                type='password' 
                name='password' 
                onChange={handleChange} 
                value={values.password}
                placeholder='Enter your password'
              />
            </div>

            {state === "Login" && (
              <p 
                onClick={()=>navigateToForget()} 
                className='text-blue-400 cursor-pointer text-sm mb-6 hover:text-blue-300 hover:underline'
              >
                Forgot password?
              </p>
            )}

            <button 
              type="submit" 
              className='w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 mb-4'
            >
              {state === 'Sign-up' ? 'Create Account' : 'Login'}
            </button>

            <div className='text-center'>
              {state === 'Sign-up' ? (
                <p className='text-gray-400'>
                  Already have an account?{' '}
                  <span 
                    onClick={() => setState('Login')} 
                    className='text-blue-400 font-semibold cursor-pointer hover:text-blue-300 hover:underline'
                  >
                    Login here
                  </span>
                </p>
              ) : (
                <p className='text-gray-400'>
                  Don't have an account?{' '}
                  <span 
                    onClick={() => setState('Sign-up')} 
                    className='text-blue-400 font-semibold cursor-pointer hover:text-blue-300 hover:underline'
                  >
                    Sign up here
                  </span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>

    {/* Phone Number Modal */}
    {showPhoneModal && (
      <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
        <div className='bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-2xl font-bold text-gray-200'>📱 Add Phone Number</h2>
            <button
              onClick={() => setShowPhoneModal(false)}
              className='text-gray-400 hover:text-gray-200 text-2xl'
            >
              ×
            </button>
          </div>
          
          <p className='text-gray-400 mb-4'>
            To receive WhatsApp and SMS notifications for your appointments, please add your phone number.
          </p>
          
          <div className='mb-4'>
            <label className='block text-sm font-semibold text-gray-300 mb-2'>
              Phone Number
            </label>
            <input
              type='tel'
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder='Enter phone number (e.g., +91 9662137457)'
              className='w-full border-2 border-gray-600 rounded-lg px-4 py-2 bg-gray-700 text-gray-100 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-800'
            />
            <p className='text-xs text-gray-400 mt-1'>
              Include country code (e.g., +91 for India)
            </p>
          </div>
          
          <div className='flex gap-3'>
            <button
              onClick={updatePhoneNumber}
              disabled={isUpdatingPhone}
              className='flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
            >
              {isUpdatingPhone ? 'Adding...' : 'Add Phone Number'}
            </button>
            <button
              onClick={() => setShowPhoneModal(false)}
              className='px-6 py-2 border-2 border-gray-600 rounded-lg font-semibold text-gray-300 hover:bg-gray-700 transition-all duration-300'
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

export default Login
