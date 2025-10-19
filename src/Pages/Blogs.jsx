import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from './Blog';

const Blogs = () => {
    const blog = useLoaderData()
    console.log(blog);
    
    return (
        <div>
            <div className='grid grid-cols-1 gap-5' >
                {
                    blog.map( data => <Blog key={data.index} data={data} > </Blog> )
                }
            </div>
        </div>
    );
};

export default Blogs;