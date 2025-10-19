
import {  toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import React, {  useEffect, useState } from 'react';
import Lower from '../Lower/Lower';
import { getLawyer, removeLawyer } from '../utils/utils';
import Chart from '../Chart/Chart';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
   
    const stored = getLawyer()
    setBookings(stored);
  }, []);

 const handelRemove = (id) => {
            const update = removeLawyer(id)
            setBookings(update)
            toast.success("Appointment cancelled successfully!");
};


  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold text-center mb-5">My Today Appointments</h1>
        <p className="text-center mb-20">Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</p>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {bookings.map(lawyer => (
          <Chart key={`chart-${lawyer.id}`} lawyer={lawyer} />
        ))}
      </div>
          
      {
        bookings.length === 0 ? (
         <div>
        
         </div>
        ) : (
          bookings.map(lawyer => (
            
            <div key={lawyer.id} className="card bg-base-100 shadow-md mb-4 p-4 rounded-lg">
                <div>
                    
                </div>
              <div className=" items-center space-y-5">
               
                <div className=' flex justify-around items-center ' >
                  <div>
                    <h2 className="text-xl font-semibold">{lawyer.name}</h2>
                    <p>Expreance : {lawyer.experience} </p>
                  </div>
                
                  <p>Fee: {lawyer.ConsultationFee}</p>
                  
                </div>
                <button onClick={() => handelRemove(lawyer.id) } className='text-2xl btn w-full rounded-2xl p-3 bg-white border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white ' >Cancel Appointment</button>
                

              </div>
                    <ToastContainer></ToastContainer>
            </div>
            
          ))
        )
      }
    </div>

  );
};

export default MyBookings;





