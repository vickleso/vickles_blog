import React from 'react';
import '.navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar" role='navigation'>
        {/* Navbar content will go here */}
        <div className='navbar-top'>
            <ul>
                  <li><a href=''>Home</a></li>
                  <li>BLogs</li>
                  <li>Projects</li>
                  <li>Socials</li>
            </ul>
        </div>
</nav>
);
};

export default Navbar;