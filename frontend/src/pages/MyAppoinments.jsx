import React from 'react'
import {useContext,useState,useEffect} from 'react'
import {AppContext} from '../context/AppContext.jsx'
import { useNavigate } from "react-router";
import axios from 'axios'
import {toast} from 'react-toastify'

const MyAppoinments = () => {
  const {backendUrl,token,getDoctorsData} = useContext(AppContext)
  const [appoinment,setAppoinment]= useState([])
  const [showCancelConfirm, setShowCancelConfirm] = useState(false)
  const [appointmentToCancel, setAppointmentToCancel] = useState(null)
  let navigate = useNavigate();
  const months = [' ','Jan',"Feb","Mar","Apr","May","Jun","Jul","Aug",'Sep','Oct',"Nov",'Dec']
  const slotDateFormate = (slotDate) =>{
    const dateArr = slotDate.split('_')
    return dateArr[0]+ " " + months[Number(dateArr[1])] + " " + dateArr[2]
  } 
  const getAppoinment = async () =>{
    try {
      const {data} = await axios.get(backendUrl +'/api/user/appoinments',{headers:{token}})
    if(data.success){
      setAppoinment(data.appoinment.reverse())
    }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }
  const handleCancelClick = (appoinmentId) => {
    setAppointmentToCancel(appoinmentId)
    setShowCancelConfirm(true)
  }

  const cancelAppoinment = async () => {
    if (!appointmentToCancel) return
    
    try {
      const { data } = await axios.post(
        backendUrl + '/api/user/cancel-appoinment',
        { appoinmentId: appointmentToCancel }, 
        { headers: { token } } 
      );
      
      if(data.success){
        toast.success(data.message)
        getAppoinment();
        getDoctorsData()
        setShowCancelConfirm(false)
        setAppointmentToCancel(null)
      }else{
        toast.error(data.message)
      }
        
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    } finally {
      setShowCancelConfirm(false)
      setAppointmentToCancel(null)
    }
  }
  const initPay = (order) =>{
      const options = {
        key: import.meta.env.VITE_RAZOR_PAY_ID,
        amount:order.amount,
        currecny:order.currecny,
        name:'Appoinment Payment',
        description:'Appoinment Payment',
        order_id:order.id,
        receipt:order.receipt,
        handler: async(response)=>{
          console.log(response)
            try {
                const {data} = await axios.post(backendUrl + '/api/user/verifyRazorpay',response,{headers:{token}})
                console.log("Res",response)
                if(data.success){
                  getAppoinment()
                  navigate('/my-appoinments')
                }
            } catch (error) {
              console.log(error)
              toast.error(error.message)
            }
        }
      }
      const rzp = new window.Razorpay(options)
      rzp.open()
  }
  const appoinmentRazorPay = async (appoinmentId) =>{
        try {
          const {data} = await axios.post(backendUrl + '/api/user/payment-razorpay',{appoinmentId},{headers:{token}})
          if(data.success){
            initPay(data.order)
          }
        } catch (error) {
          console.log(error)
          toast.error(error.message)
        }
  }
  useEffect(()=>{
    if(token){
      getAppoinment()
    }
  },[token])
  
  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4'>
      <div className='max-w-6xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-gray-200 mb-2'>My Appointments</h1>
          <p className='text-gray-400'>Manage and track your upcoming appointments</p>
        </div>

        {appoinment.length === 0 ? (
          <div className='bg-gray-800 rounded-2xl shadow-lg p-12 text-center'>
            <div className='w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6'>
              <span className='text-5xl'>📅</span>
            </div>
            <h3 className='text-2xl font-bold text-gray-200 mb-2'>No Appointments Yet</h3>
            <p className='text-gray-400 mb-6'>Book your first appointment to get started</p>
            <button
              onClick={() => navigate('/doctors')}
              className='bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl'
            >
              Browse Doctors
            </button>
          </div>
        ) : (
          <div className='space-y-6'>
            {appoinment.slice(0, 10).map((data, index) => (
              <div 
                key={data._id || index}
                className='bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-700'
              >
                <div className='flex flex-col lg:flex-row'>
                  {/* Doctor Image */}
                  <div className='lg:w-48 h-48 lg:h-auto'>
                    <img 
                      className='w-full h-full object-cover' 
                      src={data.doctorData.image} 
                      alt={data.doctorData.name}
                    />
                  </div>

                  {/* Appointment Details */}
                  <div className='flex-1 p-6 lg:p-8'>
                    <div className='flex items-start justify-between mb-4'>
                      <div>
                        <h3 className='text-2xl font-bold text-gray-200 mb-1'>{data.doctorData.name}</h3>
                        <p className='text-blue-400 font-semibold mb-2'>{data.doctorData.speciality}</p>
                        <div className='flex items-center gap-4 text-sm text-gray-400 mb-4'>
                          <div className='flex items-center gap-2'>
                            <span>📅</span>
                            <span className='font-medium'>{slotDateFormate(data.slotDate)}</span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <span>⏰</span>
                            <span className='font-medium'>{data.slotTime}</span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <span>💰</span>
                            <span className='font-medium'>${data.amount}</span>
                          </div>
                        </div>
                        <div className='text-sm text-gray-400'>
                          <p className='font-medium mb-1'>📍 Address</p>
                          <p>{data.doctorData.address?.line1 || 'Medical Center'}</p>
                          {data.doctorData.address?.line2 && <p>{data.doctorData.address.line2}</p>}
                        </div>
                      </div>
                      
                      {/* Status Badge */}
                      <div>
                        {data.cancelled && (
                          <span className='px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-semibold'>
                            Cancelled
                          </span>
                        )}
                        {data.isCompleted && (
                          <span className='px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold'>
                            Completed
                          </span>
                        )}
                        {!data.cancelled && !data.isCompleted && data.payment && (
                          <span className='px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold'>
                            Paid
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className='flex flex-wrap gap-3 mt-6'>
                      {!data.cancelled && !data.payment && !data.isCompleted && (
                        <button 
                          onClick={() => appoinmentRazorPay(data._id)} 
                          className='px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-md hover:shadow-lg'
                        >
                          💳 Pay Online
                        </button>
                      )}
                      {!data.cancelled && !data.isCompleted && (
                        <button 
                          onClick={() => handleCancelClick(data._id)} 
                          className='px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-md hover:shadow-lg'
                        >
                          Cancel Appointment
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>

    {/* Cancel Confirmation Modal */}
    {showCancelConfirm && (
      <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
        <div className='bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6'>
          <div className='flex items-center justify-center mb-4'>
            <div className='w-16 h-16 bg-red-900/30 rounded-full flex items-center justify-center'>
              <span className='text-3xl'>⚠️</span>
            </div>
          </div>
          
          <h2 className='text-2xl font-bold text-gray-200 text-center mb-2'>
            Cancel Appointment?
          </h2>
          
          <p className='text-gray-400 text-center mb-6'>
            Are you sure you want to cancel this appointment? This action cannot be undone. The slot will be released for other patients.
          </p>
          
          <div className='flex gap-3'>
            <button
              onClick={() => {
                setShowCancelConfirm(false)
                setAppointmentToCancel(null)
              }}
              className='flex-1 px-6 py-3 border-2 border-gray-600 rounded-lg font-semibold text-gray-300 hover:bg-gray-700 transition-all duration-300'
            >
              Keep Appointment
            </button>
            <button
              onClick={cancelAppoinment}
              className='flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg'
            >
              Yes, Cancel
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}

export default MyAppoinments
