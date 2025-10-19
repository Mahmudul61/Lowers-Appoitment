import React from 'react';
import { createBrowserRouter } from 'react-router';
import ErrorPages from '../Errorpages/ErrorPages';
import Roots from '../Roots/Roots';
import Home from '../Pages/Home';
import Blogs from '../Pages/Blogs';
import MyBookings from '../Pages/My-Bookings';
import Contactus from '../Pages/Contactus';
import LowerDitels from '../Lower/LowerDitels';
import LoadingPages from '../LoadingPages/LoadingPages';

export const router = createBrowserRouter([
    {
    path: "/",

    Component: Roots,
    errorElement: <ErrorPages></ErrorPages> ,
    children:[
         {
        index:true,
        path:'/',
       Component: Home
       
      },{
        path:'my-bookings',
        Component: MyBookings
      },{
        path:'contact',
        Component: Contactus
      },
      {
        path:'/ditels/:id',
        loader: () => fetch('./lower.json'),
        Component: LowerDitels,
        
      },
      {
        path:'blogs',
        loader: () => fetch('Block.json') ,
        Component: Blogs
      }
    ]
  },
])

