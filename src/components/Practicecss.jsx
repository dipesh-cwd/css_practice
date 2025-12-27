import React from "react";

const Practicecss = () => {
  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gray-300 relative ">
      <div className="h-50 w-50 rounded-full bg-amber-600  flex justify-center items-center relative ">
        <div className=" absolute bottom-27 h-27 w-52 rounded-t-full bg-green-700 "></div>

        <div className=" absolute top-27 h-27 w-52 rounded-b-full bg-blue-800 "></div>
        <div className=" absolute  h-20 w-20  rounded-full bg-amber-600  "></div>

        <div className=" absolute  h-14 w-14  rounded-full bg-blue-500 "></div>
      </div>
    </div>
  );
};

export default Practicecss;
