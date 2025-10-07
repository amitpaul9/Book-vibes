import React from "react";

const Banner = () => {
  return (
    <div className="flex items-center justify-center gap-14 bg-[#13131305] rounded-3xl p-10 mt-10 mb-10">
      <div className="text-center ">
        <h1 className="text-6xl font-bold">
          Books to freshen up <br /> your bookshelf
        </h1>
        <button className="btn bg-[#23BE0A] text-white rounded-[8px] mt-3">
          View The List
        </button>
      </div>
      <div>
        <img src="../pngwing 1.png" alt="" />
      </div>
    </div>
  );
};

export default Banner;
