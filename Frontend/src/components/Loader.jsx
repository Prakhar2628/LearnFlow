import React from 'react';
import { ThreeDots } from 'react-loader-spinner';

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <ThreeDots
        height="80"
        width="80"
        radius="9"
        color="#4F46E5"
        ariaLabel="loading"
      />
    </div>
  );
};

export default Loader;