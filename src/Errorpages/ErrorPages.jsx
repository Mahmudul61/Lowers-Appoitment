import React from 'react';
import { useNavigate } from 'react-router';
import no from '../../public/no.jpg'
import Footer from '../Layout/Footer'
const ErrorPages = () => {
    const nagavigat = useNavigate()
    return (
        <div>
            
             <div className='flex justify-center items-center flex-col gap-2.5 my-7'>

      <img  className='w-72 rounded-2xl shadow-2xl' src={no} alt="not Found" />
      <h1 className='text-3xl text-pink-600 font-bold'>404 - Page Not Found</h1>
        <h3>Oops! The page you are for does not exist </h3>
  
        <button onClick={() => nagavigat("/")} className='btn bg-green-600 hover:bg-green-700 text-white'>Go Back Home </button>
     </div>
        </div>
    );
};

export default ErrorPages;