import React from 'react';
import Home from '../Pages/Home';
import Navbar from '../Layout/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Layout/Footer';


const Roots = () => {
    
    return (
        <div className='w-11/12 mx-auto' >
           
           <Navbar></Navbar>
           <Outlet></Outlet>
           <Footer></Footer>
            
        </div>
    );
};

export default Roots;