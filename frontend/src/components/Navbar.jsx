import React, { useState,useContext } from 'react';
import { assets } from '../assets/assets_frontend/assets';
import { NavLink, useNavigate } from 'react-router-dom';
import {AppContext} from '../context/AppContext'
import '../root.css';

const Navbar = () => {
  const navigate = useNavigate(); 
  const [showMenu, setShowMenu] = useState(false);
  const {token,setToken,userData} = useContext(AppContext)

  const logOut = () =>{
    setToken(false)
    localStorage.removeItem('token')
    navigate('/')
  } 

  return (
    <nav className='bg-gray-900 shadow-md sticky top-0 z-40 backdrop-blur-sm bg-gray-900/95 border-b border-gray-700'>
      <div className='max-w-7xl mx-auto px-4 lg:px-8'>
        <div className='flex items-center justify-between h-20'>
          {/* Logo */}
          <div 
            onClick={() => { navigate('/'); scrollTo(0, 0); }}
            className='cursor-pointer flex items-center gap-2'
          >
            <img
              src={assets.logo}
              alt="Logo"
              className='w-40 sm:w-44 h-auto transition-transform hover:scale-105'
            />
          </div>

          {/* Desktop Navigation */}
          <ul className='hidden lg:flex items-center gap-8 font-medium'>
            <NavLink 
              to='/' 
              className={({ isActive }) => 
                `py-2 px-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-400 bg-blue-900/30 font-semibold' 
                    : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800'
                }`
              }
            >
              <li>Home</li>
            </NavLink>
            <NavLink 
              to='/doctors' 
              className={({ isActive }) => 
                `py-2 px-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-400 bg-blue-900/30 font-semibold' 
                    : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800'
                }`
              }
            >
              <li>All Doctors</li>
            </NavLink>
            <NavLink 
              to='/about' 
              className={({ isActive }) => 
                `py-2 px-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-400 bg-blue-900/30 font-semibold' 
                    : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800'
                }`
              }
            >
              <li>About</li>
            </NavLink>
            <NavLink 
              to='/contact' 
              className={({ isActive }) => 
                `py-2 px-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'text-blue-400 bg-blue-900/30 font-semibold' 
                    : 'text-gray-300 hover:text-blue-400 hover:bg-gray-800'
                }`
              }
            >
              <li>Contact</li>
            </NavLink>
          </ul>

          {/* User Actions */}
          <div className='flex items-center gap-4'>
            {token && userData ? (
                <div className='flex items-center gap-3'>
                <div className='hidden md:flex items-center gap-2 text-sm text-gray-400'>
                  <span>Welcome,</span>
                  <span className='font-semibold text-gray-200'>{userData.name?.split(' ')[0]}</span>
                </div>
                <div className='relative group'>
                  <div className='flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-gray-800 transition-all'>
                    <img 
                      src={userData.image} 
                      className='w-10 h-10 rounded-full border-2 border-blue-400 object-cover shadow-md' 
                      alt="profile" 
                    />
                    <svg className='w-4 h-4 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                    </svg>
                  </div>

                  <div className='absolute top-full right-0 mt-2 w-56 bg-gray-800 rounded-xl shadow-2xl border border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50'>
                    <div className='p-2'>
                      <div className='px-4 py-3 border-b border-gray-700'>
                        <p className='font-semibold text-gray-200'>{userData.name}</p>
                        <p className='text-sm text-gray-400'>{userData.email}</p>
                      </div>
                      <div className='py-2'>
                        <button 
                          onClick={() => { navigate('/my-profile'); setShowMenu(false); }} 
                          className='w-full text-left px-4 py-2.5 text-gray-300 hover:bg-blue-900/30 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-2'
                        >
                          <span>👤</span> My Profile
                        </button>
                        <button 
                          onClick={() => { navigate('/my-appoinments'); setShowMenu(false); }} 
                          className='w-full text-left px-4 py-2.5 text-gray-300 hover:bg-blue-900/30 hover:text-blue-400 rounded-lg transition-all duration-200 flex items-center gap-2'
                        >
                          <span>📅</span> My Appointments
                        </button>
                        <button 
                          onClick={logOut} 
                          className='w-full text-left px-4 py-2.5 text-red-400 hover:bg-red-900/30 rounded-lg transition-all duration-200 flex items-center gap-2'
                        >
                          <span>🚪</span> Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className='hidden lg:block bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
              >
                Get Started
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMenu(true)}
              className='lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors'
            >
              <img
                className='w-6 h-6'
                src={assets.menu_icon}
                alt="menu"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed top-0 right-0 bottom-0 bg-gray-900 z-50 transition-all duration-300 ease-in-out shadow-2xl ${showMenu ? 'w-full max-w-sm' : 'w-0 overflow-hidden'}`}>
        <div className='flex items-center justify-between px-6 py-6 border-b border-gray-700'>
          <img className='w-32' src={assets.logo} alt="Logo" />
          <button 
            onClick={() => setShowMenu(false)}
            className='p-2 rounded-lg hover:bg-gray-800 transition-colors'
          >
            <img className='w-6 h-6' src={assets.cross_icon} alt="Close" />
          </button>
        </div>
        <div className='px-6 py-6'>
          <ul className='flex flex-col gap-2'>
            <NavLink onClick={() => setShowMenu(false)} to="/">
              <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>Home</li>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/doctors">
              <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>All Doctors</li>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/about">
              <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>About</li>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/contact">
              <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>Contact</li>
            </NavLink>
            {token && userData && (
              <>
                <NavLink onClick={() => setShowMenu(false)} to="/my-profile">
                  <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>My Profile</li>
                </NavLink>
                <NavLink onClick={() => setShowMenu(false)} to="/my-appoinments">
                  <li className='px-4 py-3 rounded-lg hover:bg-blue-900/30 text-gray-300 hover:text-blue-400 font-medium transition-all'>My Appointments</li>
                </NavLink>
                <button
                  onClick={() => { logOut(); setShowMenu(false); }}
                  className='w-full text-left px-4 py-3 rounded-lg hover:bg-red-900/30 text-red-400 font-medium transition-all'
                >
                  Logout
                </button>
              </>
            )}
            {!token && (
              <button
                onClick={() => { navigate('/login'); setShowMenu(false); }}
                className='mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all'
              >
                Get Started
              </button>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
