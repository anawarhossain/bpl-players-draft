import React from "react";
import Footerbg from "../../assets/bg-shadow.png"
import FooterLogo from "../../assets/logo-footer.png"

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#06091A] relative mt-40">
        <div className="container mx-auto px-4">
          <div className="relative -top-32 left-0 right-0 border-2 border-white/20 p-4 rounded-3xl bg-white/5 backdrop-blur-sm">
            <div
              className="bg-white rounded-2xl p-10 text-center shadow-xl overflow-hidden relative bg-cover bg-center"
              style={{ backgroundImage: `url(${Footerbg})` }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">
                Subscribe to our Newsletter
              </h2>
              <p className="text-gray-500 mb-8">
                Get the latest updates and news right in your inbox!
              </p>

              <div className="flex flex-col md:flex-row justify-center items-center gap-4 max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-6 py-3 border border-gray-300 rounded-xl "
                />
                <button className="w-full md:w-auto px-8 py-3 bg-linear-to-r from-[#D087B3] to-[#E7C15F] text-black font-bold rounded-xl shadow-lg">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 -mt-10 pb-10">
          <div className="flex justify-center mb-12">
            <img
              src={FooterLogo}
              alt="Cricket Logo"
              className="h-24"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-white">
            <div>
              <h3 className="text-lg font-bold mb-4">About Us</h3>
              <p className="text-gray-400 leading-relaxed">
                We are a passionate team dedicated to providing the best
                services to our customers.
              </p>
            </div>

            <div className="md:ml-12">
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="text-gray-400 space-y-2 list-disc list-inside">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Subscribe</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to our newsletter for the latest updates.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-l-xl text-black bg-white"
                />
                <button className="px-6 py-3 bg-linear-to-r from-[#D087B3] to-[#E7C15F] text-black font-bold rounded-r-xl">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <hr className="border-gray-800 mt-16 mb-8" />
          <p className="text-gray-500 text-center">
            @2024 Your Company All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
