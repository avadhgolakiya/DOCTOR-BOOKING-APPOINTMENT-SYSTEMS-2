import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { assets } from '../assets/assets_frontend/assets';
import RelatedDoctors from '../components/RelatedDoctors';
import { AppContext } from '../context/AppContext';
import {toast} from 'react-toastify'
import {useNavigate} from 'react-router-dom'
import  axios from 'axios'

const Appoinments = () => {
  const { docId } = useParams();
  const { doctors,backendUrl,token,getDoctorsData } = useContext(AppContext);
  const [doctor, setDoctor] = useState({});
  const navigate = useNavigate()

  let Days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const [doctorsSlot, setDoctorsSlot] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');

  const getAvailableSlot = async () => {
    setDoctorsSlot([]);
    let todayDate = new Date();
  
    const slotsBooked = doctor.slotsBooked || {};
  
    for (let i = 0; i < 7; i++) {
      let curentDate = new Date(todayDate);
      curentDate.setDate(todayDate.getDate() + i);
  
      let endTime = new Date(curentDate);
      endTime.setHours(21, 0, 0, 0);
  
      if (todayDate.getDate() === curentDate.getDate()) {
        curentDate.setHours(curentDate.getHours() > 10 ? curentDate.getHours() + 1 : 10);
        curentDate.setMinutes(curentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        curentDate.setHours(10);
        curentDate.setMinutes(0);
      }
  
      let timeSlot = [];
  
      while (curentDate < endTime) {
        let formattedTime = curentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
        let day = curentDate.getDate();
        let month = curentDate.getMonth() + 1;
        let year = curentDate.getFullYear();
        const slotDateKey = `${day}_${month}_${year}`;
  
        if (!slotsBooked[slotDateKey] || !slotsBooked[slotDateKey].includes(formattedTime)) {
          timeSlot.push({
            dateTime: new Date(curentDate),
            time: formattedTime,
          });
        }
  
        curentDate.setMinutes(curentDate.getMinutes() + 30);
      }
  
      if (timeSlot.length > 0) setDoctorsSlot(prev => [...prev, timeSlot]);
    }
  };
  

  useEffect(() => {
    if (docId && doctors.length) {
      const findAppo = doctors.find((doc) => doc._id === docId);
      if (findAppo) setDoctor(findAppo);
    }
  }, [docId, doctors]);

  useEffect(() => {
    if (doctor?._id) getAvailableSlot();
  }, [doctor]);

  const bookAppoinemnt = async() =>{
    if(!token){
          toast.warn('Login to book appoinment')
          return  navigate('/login')
    }
    if(!slotTime){
      toast.warn('Please select a time slot')
      return
    }
    try {
        let date = doctorsSlot[slotIndex][0].dateTime
        let day = date.getDate();
        let month = date.getMonth()+1;
        let year = date.getFullYear()

        const slotDate = day + '_' + month + "_" + year
        const {data} = await axios.post(backendUrl + '/api/user/book-appointment',{docId,slotDate,slotTime},{headers:{ token}})
        if (data.success) {
          toast.success(data.message);
          getDoctorsData();
          navigate('/my-appoinments');
        }
        else{
              toast.error(data.message)
        }
    } catch (error) {
        console.log(error)
        toast.error(error.message)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4'>
      <div className='max-w-6xl mx-auto'>
        {/* Doctor Info Card */}
        <div className='bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8'>
          <div className='flex flex-col lg:flex-row'>
            {/* Doctor Image */}
            <div className='lg:w-80 h-80 lg:h-auto relative'>
              <img
                className="w-full h-full object-cover"
                src={doctor?.image}
                alt={doctor?.name || 'Doctor'}
              />
              <div className='absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full'>
                <span className='text-sm font-semibold text-gray-800'>${doctor?.fees}</span>
              </div>
            </div>

            {/* Doctor Details */}
            <div className="flex-1 p-8">
              <div className='flex items-center gap-3 mb-4'>
                <h1 className="text-3xl font-bold text-gray-200">
                  {doctor?.name}
                </h1>
                <img className="w-6" src={assets.verified_icon} alt="verified" />
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className='px-4 py-1.5 bg-blue-900/30 text-blue-400 rounded-full text-sm font-semibold'>
                  {doctor?.speciality}
                </span>
                <span className='px-4 py-1.5 bg-gray-700 text-gray-300 rounded-full text-sm'>
                  {doctor?.experience}
                </span>
              </div>

              <div className='mb-6'>
                <h3 className="flex items-center gap-2 font-semibold text-gray-300 mb-2">
                  About
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {doctor?.about || 'Experienced healthcare professional dedicated to providing quality medical care.'}
                </p>
              </div>

              <div className='flex items-center gap-4 text-sm text-gray-400'>
                <div className='flex items-center gap-2'>
                  <span>📍</span>
                  <span>{doctor?.address?.line1 || 'Medical Center'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Section */}
        <div className='bg-gray-800 rounded-2xl shadow-xl p-8'>
          <h2 className='text-2xl font-bold text-gray-200 mb-6'>Select Date & Time</h2>
          
          {/* Date Selection */}
          <div className='mb-8'>
            <p className='text-sm font-semibold text-gray-300 mb-4'>Choose Date</p>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {doctorsSlot.length > 0 &&
                doctorsSlot.map((data, index) => (
                  <button
                    onClick={() => {
                      setSlotIndex(index)
                      setSlotTime('')
                    }}
                    className={`min-w-20 py-4 px-4 rounded-xl cursor-pointer transition-all duration-300 flex flex-col items-center ${
                      slotIndex === index
                        ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600'
                    }`}
                    key={index}
                  >
                    <p className='text-xs font-medium mb-1'>{data[0] && Days[data[0].dateTime.getDay()]}</p>
                    <p className='text-xl font-bold'>{data[0] && data[0].dateTime.getDate()}</p>
                    <p className='text-xs mt-1'>{data[0] && data[0].dateTime.toLocaleDateString('en-US', { month: 'short' })}</p>
                  </button>
                ))}
            </div>
          </div>

          {/* Time Selection */}
          {doctorsSlot.length > 0 && doctorsSlot[slotIndex] && (
            <div className='mb-8'>
              <p className='text-sm font-semibold text-gray-300 mb-4'>Choose Time</p>
              <div className="flex flex-wrap gap-3">
                {doctorsSlot[slotIndex].map((data, index) => (
                  <button
                    key={index}
                    onClick={() => setSlotTime(data.time)}
                    className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      data.time === slotTime
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600'
                    }`}
                  >
                    {data.time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Book Button */}
          <button 
            onClick={bookAppoinemnt} 
            disabled={!slotTime}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-lg font-semibold px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {slotTime ? `Book Appointment for ${slotTime}` : 'Select a time slot to continue'}
          </button>
        </div>

        <RelatedDoctors docId={docId} speciality={doctor?.speciality} />
      </div>
    </div>
  );
};

export default Appoinments;
