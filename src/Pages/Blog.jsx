import React from 'react';
import { CiCalendar } from "react-icons/ci";
const Blog = ({data}) => {
    const{question,answer,date} = data
    return (
        <div>
            <div className='w-10/12 h-72 mx-auto bg-gray-100 rounded-xl'>
                <h1 className='text-2xl font-bold p-5' > {question} </h1>
                <div className='border border-dashed' ></div>
                <p className='text-blue-300 font-semibold p-2 ' >Answer : </p>
                <h2 className='p-5' >{answer}</h2>
                <div className='border border-dashed' ></div>
                <div className='flex  items-center gap-3 p-3'>
                    <CiCalendar size={20} />
                    <h3>Added at {date} </h3>
                </div>
            </div>
        </div>
    );
};

export default Blog;