import React from 'react';
import NavbarLogo from '../../assets/logo.png'
import NavbarIcon from '../../assets/dollar.png'

const Navbar = () => {
    return (
      <div className="container mx-auto">
        <nav className="flex justify-between items-center">
          <div>
            <img src={NavbarLogo} alt="Cricket Logo" />
          </div>
          <div className="flex justify-center items-center gap-5">
            <ul className="flex justify-center items-center gap-5">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">Fixture</a>
              </li>
              <li>
                <a href="">Teams</a>
              </li>
              <li>
                <a href="">Schdule</a>
              </li>
            </ul>
            <div className="flex justify-center items-center gap-2 p-2 font-bold rounded-lg btn bg-white">
              <span>0</span>
              <p>Coin</p>
              <img src={NavbarIcon} alt="Coin Icon" />
            </div>
          </div>
        </nav>
      </div>
    );
};

export default Navbar;