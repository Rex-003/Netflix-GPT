import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="p-36 px-13">
      <h1 className="text-6xl font-bold py-2">{title}</h1>
      <p className="text-lg w-1/3 py-5">{overview}</p>
      <div>
        <button className="bg-gray-300 py-3 px-10 text-lg rounded-lg w-35 cursor-pointer">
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
