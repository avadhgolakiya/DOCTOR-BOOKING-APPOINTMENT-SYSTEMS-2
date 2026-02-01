import React from 'react'
import { useParams, useNavigate } from "react-router";
import {useContext,useState,useEffect} from 'react'
import {AppContext} from '../context/AppContext.jsx'


const Doctor = () => {
  const {speciality} = useParams()
  let [filter,setFilter] = useState([])
  const [showFilter,setShowFilter] = useState(false)
  const {doctors} = useContext(AppContext)

  const filterData = () =>{
    if(speciality){
      setFilter(doctors.filter((doc) => doc.speciality === speciality))
    }else{
            setFilter(doctors)
    }
  }
  const toggling = ()=>{
    setShowFilter(!showFilter)
  }
  useEffect(()=>{
    filterData()
  },[doctors,speciality])
  const navigate = useNavigate()
  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-8 px-4'>
      <div className='max-w-7xl mx-auto'>
        <p className='text-gray-400 mb-6'>Browse through the doctors specialist.</p>
        <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
          <button 
            className={`py-1 px-3 border border-gray-600 rounded text-sm transition-all sm:hidden bg-gray-800 text-gray-300 ${showFilter ? "bg-blue-600 text-white" : ''}`} 
            onClick={toggling}
          >
            Filters
          </button>
          <div className={`flex-col gap-4 text-sm text-gray-300 items-center w-[100%] sm:w-[auto] ${showFilter ? 'flex' : 'hidden sm:flex '}`}>
            <p 
              onClick={()=> speciality =="General physician" ? navigate('/doctors') : navigate('/doctors/General physician') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="General physician" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              General physician
            </p>
            <p 
              onClick={()=> speciality =="Gynecologist" ? navigate('/doctors') : navigate('/doctors/Gynecologist') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="Gynecologist" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              Gynecologist
            </p>
            <p 
              onClick={()=> speciality =="Dermatologist" ? navigate('/doctors') : navigate('/doctors/Dermatologist') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="Dermatologist" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              Dermatologist
            </p>
            <p 
              onClick={()=> speciality =="Pediatricians" ? navigate('/doctors') : navigate('/doctors/Pediatricians') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="Pediatricians" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              Pediatricians
            </p>
            <p 
              onClick={()=> speciality =="Neurologist" ? navigate('/doctors') : navigate('/doctors/Neurologist') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="Neurologist" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              Neurologist
            </p>
            <p 
              onClick={()=> speciality =="Gastroenterologist" ? navigate('/doctors') : navigate('/doctors/Gastroenterologist') } 
              className={`w-[100%] pl-3 py-1.5 pr-16 border border-gray-600 rounded transition-all cursor-pointer bg-gray-800 hover:bg-gray-700 ${
                speciality=="Gastroenterologist" ? "bg-blue-600 text-white border-blue-500" : ""
              }`}
            >
              Gastroenterologist
            </p>
          </div>
          <div className='w-full flex flex-wrap gap-4 pt-5 gap-y-6 px-0 justify-center'>
          {
                    filter.map((data,index)=>(
                                <div 
                                  onClick={()=>navigate(`/appoinments/${data._id}`)} 
                                  key={index} 
                                  className='border border-gray-700 bg-gray-800 rounded-xl cursor-pointer overflow-hidden hover:translate-y-[-10px] transition-all duration-500 md:w-50 sm:w-80 w-100 hover:border-blue-500'
                                >
                                    <img className='bg-gray-700' src={data.image} alt={data.name}/>
                                    <div className='p-4'>
                                        <div className={`flex items-center text-center gap-2 text-sm ${
                                          data.available ? 'text-green-400' : 'text-red-400'
                                        }`}>
                                        <p className={`w-2 h-2 ${data.available ? 'bg-green-400' : 'bg-red-400'} rounded-full`}></p>
                                        <p>{data.available ? 'Available' : 'Not Available'}</p>
                                        </div>
                                        <p className='text-gray-200 text-lg font-medium'>{data.name}</p>
                                        <p className='text-gray-400 text-sm'>{data.speciality}</p>
                                    </div>
                                </div>
                    ))
                }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Doctor
