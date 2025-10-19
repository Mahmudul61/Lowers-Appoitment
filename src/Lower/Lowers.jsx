import React, { use } from 'react';
import Lower from './Lower';
import Count from '../Countup.jsx/Count';
const Lowers = ({Promice}) => {
    const user = use(Promice)
   

    return (
        <div>
            {/* <h1>sfkj</h1> */}
            <div className='space-y-3 mb-14' >
                <h1 className='text-3xl font-semibold text-center '>Our Best Lawyers</h1>
                <p className='text-center'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>
            <h2>total : {user.length} </h2>
            <div className='grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-2 md:grid-cols-2 gap-10 p-5' >
                {
                    user.map( data => <Lower key={data.id} data ={data} ></Lower> )
                }
            </div>
            <div className=' flex  justify-center items-center'>
                <button className='btn rounded-2xl w-54 bg-emerald-800 text-white' > view All </button>
            </div>
            <section className='mt-10 mb-5'>
             <div className='mb-10 space-y-3.5'>
                <h1 className='text-3xl font-bold text-center'>We Provide Best Law Services
</h1>
                        <p className='text-xl text-center' >Our platform connects you with verified, experienced Lawyers across various specialities — all at your convenience.
</p>
             </div>
             <div>
                <Count></Count>
             </div>
            </section>
        </div>
    );
};

export default Lowers;