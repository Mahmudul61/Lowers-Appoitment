import React from 'react';
import Bg from '../../public/banner-img-1.png'
const Banar = () => {
    return (
        <div>
             <div  className="bg-cover bg-center h-[730px] rounded-3xl text-white flex items-center justify-start mb-14  "
        style={{ backgroundImage: `url(${Bg})` }} >

          
                <div className=' mx-auto space-y-7' >
                 <h1 className='text-4xl text-center text-white font-bold ' >It avoids subjective claims or <br /> exaggeration  that might raise red <br /> flags legally</h1>
                <p className='text-center text-gray-200' >Our platform connects you with verified, experienced doctors across various specialties — all at your  convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
               </div>
               
             </div>
        </div>
    );
};

export default Banar;