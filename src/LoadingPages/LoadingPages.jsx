import React from 'react';
import { ScaleLoader }from "react-spinners"

const LoadingPages = () => {
    return (
        <div>
             <div className='flex justify-center items-center my-10 '>
  
        <ScaleLoader color="#21e922" />
        
      </div>
        </div>
    );
};

export default LoadingPages;