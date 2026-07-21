import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video pt-[15%] px-24 absolute text-white bg-gradient-to-r from-black">
      <h1 className="text-6xl font-bold py-2">{title}</h1>
      <p className="text-lg w-1/3 py-5">{overview}</p>
      <div>
        <button className="bg-white hover:opacity-70 py-3 px-10 text-black text-lg rounded-lg w-35 cursor-pointer">
          ▶ Play
        </button>
        <button className="bg-gray-300/30 py-3 px-10 text-lg rounded-lg w-40 ml-5 cursor-pointer ">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
