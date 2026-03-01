import React from "react";
import NotFoundImage from "D:/Projects/RoveRiders/Frontend/src/assets/404 Error-bro.png";

const NotFound = () => {
  return (<>
    <div className="min-h-screen flex flex-col  items-center sm:pt-15 pt-18">
    <img src={NotFoundImage} alt="Page Not Found Image" className='w-full max-w-md h-auto object-contain' />
    <h1 className='mt-6 text-center text-2xl mx-10 sm:text-3xl text-gray-600'>Sorry, The page could not be found</h1>
    </div>
  
  </>);
};

export default NotFound;
