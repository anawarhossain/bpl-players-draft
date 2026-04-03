import React from "react";
import BannerImage from "../../assets/banner-main.png";
import BannerShadow from "../../assets/bg-shadow.png";

const Banner = () => {
  return (
    <div className="container mx-auto">
      <div className="relative w-full rounded-xl overflow-hidden bg-black">
        <img
          className="w-full object-cover"
          src={BannerShadow}
          alt="Banner Images shadow"
        />
        <div className="absolute inset-0 flex flex-col text-white justify-center items-center text-center p-6">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <img className="mx-auto" src={BannerImage} alt="Banner Images" />
            <h1 className="text-2xl font-bold mb-2 mt-2 leading-tight">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h1>
            <p className="text-gray-300 text-sm md:text-lg mb-6">
              Beyond Boundaries Beyond Limits
            </p>
            <div className="border border-[#E8E8E8] rounded-lg py-2 px-2 hover:bg-linear-to-r from-[#D087B3] to-[#E7C15F]">
              <button className="bg-linear-to-r from-[#D087B3] to-[#E7C15F] text-black font-bold py-2 px-2 rounded-lg w-fit transition">
                Claim Free Credit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
