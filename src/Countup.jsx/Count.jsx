import React from 'react';
import CountUp from 'react-countup';
import CounterUp from "react-countup"

import low from '../../public/lawyer.png'
import patients from '../../public/success-patients.png'
import reviw from '../../public/success-review.png'
import staffs from '../../public/success-staffs.png'
const Count = () => {
    return (
        <div>

                     <div className='grid grid-cols-1 lg:grid-cols-4 my-9 w-full mx-auto gap-14'>

        <div className=' h-60 bg-[#0F0F0F05] border-[#0F0F0F15] border-2  rounded-2xl'>

          <div className='py-8 px-9'>


            <img className='w-25' src={ low} alt="" />

            <h1>
              <CounterUp className='text-5xl font-bold' start={0} end={179} duration={20} delay={1} /> <span className='text-4xl font-bold'>+</span></h1>


            <h3 className='text-[#0F0F0F60] py-3'>Total Reviews</h3>

          </div>

        </div>

        <div className=' h-60 bg-[#0F0F0F05] border-[#0F0F0F15] border-2  rounded-2xl'>

          <div className='py-8 px-9'>


            <img src={patients} alt="" />

            <h1>
              <CounterUp className='text-5xl font-bold' start={0} end={1800} duration={20} delay={1} /> <span className='text-4xl font-bold'>+</span></h1>


            <h3 className='text-[#0F0F0F60] py-3'>Total Reviews</h3>

          </div>

        </div>
        <div className=' h-60 bg-[#0F0F0F05] border-[#0F0F0F15] border-2  rounded-2xl'>

          <div className='py-8 px-9'>


            <img src={reviw} alt="" />

            <h1>
              <CounterUp className='text-5xl font-bold' start={0} end={467} duration={20} delay={1} /> <span className='text-4xl font-bold'>+</span></h1>


            <h3 className='text-[#0F0F0F60] py-3'>Total Reviews</h3>

          </div>

        </div>
        <div className=' h-60 bg-[#0F0F0F05] border-[#0F0F0F15] border-2  rounded-2xl'>

          <div className='py-8 px-9'>


            <img src={staffs} alt="" />

            <h1>
              <CounterUp className='text-5xl font-bold' start={0} end={300} duration={20} delay={1} /> <span className='text-4xl font-bold'>+</span></h1>


            <h3 className='text-[#0F0F0F60] py-3'>Total Reviews</h3>

          </div>

        </div>
   



      </div>


        </div>
    );
};

export default Count;