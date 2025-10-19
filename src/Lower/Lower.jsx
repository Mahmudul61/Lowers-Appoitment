import React, { } from 'react';
// import low from '../../public/lawyer.png'
import { Link } from 'react-router';
const Lower = ({data}) => {
    const { id ,image , name ,speciality,experience,licenseNumber} = data


   
    return (
        <div>
            
           <div className='border  rounded-2xl flex  justify-center items-center gap-10 p-5  '>
            <div className=' w-48  mt-5 mb-5 rounded-2xl '>
                <img src={image} alt="" />
            </div>
            <div className='space-y-2' >
               <div className='flex justify-around '>
                 <button className='btn bg-gray-100 rounded text-[#09982F] '>Abaliable</button>
                <button className='btn bg-gray-100 rounded text-[#176AE5] '>Experience : {experience} </button>
               </div>
                <h1 className='text-xl font-bold'> {name} </h1>
                <h3>{speciality} </h3>
                <h3>Licence No : {licenseNumber} </h3>
              
                <Link to={`/ditels/${id}`}>
                 <button className='btn rounded-xl text-blue-500 border-blue-500 bg-white ' >View Details
                    
                </button>
                </Link>
               
            </div>
           
            
           </div>
        </div>
    );
};

export default Lower;