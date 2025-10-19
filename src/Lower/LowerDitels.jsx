import React from 'react';
import { Link, useLoaderData, useNavigate, useParams } from 'react-router';
// import low from '../../public/lawyer.png'
import { addLawyers } from '../utils/utils';
import {  ToastContainer } from 'react-toastify';
const LowerDitels = () => {
 
    

        const {id} = useParams()
    // console.log(id);
    const ids = parseInt(id)
    const data = useLoaderData();
    // console.log(data);
    const singleData = data.find( book => book.id === ids)
    console.log(singleData);
    
    const {name , experience,licenseNumber,image,availableDays,speciality,ConsultationFee} = singleData

    
  const navigate = useNavigate(); 

  const handellower = () => {
    addLawyers(singleData); 
    setTimeout(() => {
      navigate('/my-bookings'); 
    }, 1500);
  };
        
    return (
        <div>
            <div className='w-10/12 h-72 mx-auto bg-gray-50 border rounded-2xl mb-10  '>
                  <div className='mt-10'>
                      <h1 className='text-4xl text-center '>Lawyer’s Profile Details</h1>
                    <p className='text-center mt-4'>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>
                  </div>
            </div>


     <div className="card card-side bg-base-100 shadow-sm">
  <figure>
    <img className='w-48 rounded p-5'
      src={image}
      alt="" />
  </figure>
  <div className="card-body space-y-2 ">
  
     <button className='btn bg-gray-100 text-blue-300 rounded-2xl'>Experience : {experience} </button>
    <h2 className="card-title flex justify-center ">{name}</h2>
    <p className=' flex justify-center gap-12' > <span> {speciality} </span> <span>l{licenseNumber}</span> </p>
 
    <div className='flex justify-center  gap-7'>
        <h4>Availability :  </h4>
        {
                availableDays.map( day => <button className='btn bg-gray-100 text-[#FFA000]' >{day}</button> )
            }
       
    </div>
    <h3 className='text-center font-semibold'>Consultation Fee:  <span className='text-green-600 font-semibold'>{ConsultationFee}</span> </h3>
    
  </div>
</div>


                <div className='mt-10 w-10/12 h-72 mx-auto rounded-2xl bg-gray-100'>
                        <h1 className='text-center font-bold text-3xl'>Book an Appointment</h1>
                        <div className='border-1 border-dashed  my-4 '></div>
                        <div className='flex justify-between items-center p-5'>
                            <h1>Availability</h1>
                            <button className='btn bg-gray-50 text-green-500 rounded-2xl'>Lawyer  Available Today</button>
                        </div>
                        <div className='border-1 border-dashed  '></div>
                        <div className='p-3 space-y-3'>
                            <button className=' bg-gray-50 rounded-2xl text-orange-300 w-full' >Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</button>
                            
                             <button onClick={ () => handellower()} className='btn text-white bg-green-700 rounded-3xl p-2 w-full hover:bg-white  hover:text-green-700 hover:border-2 '>
                           Book Appointment Now
                            </button>
                             <ToastContainer />
                        </div>
                </div>
        </div>
    );
};

export default LowerDitels;



