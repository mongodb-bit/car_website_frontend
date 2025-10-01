import React from 'react'
import './navbar.css'
const Navbar = () => {
  return (
    <div className='nav'>
      <div className='logo_ev'>EV_OLUTION</div>
      <ul className='nav_icons'>
        <li>Home</li>
        <li>Explore</li>
        <li className='nav_contact'>Contact</li>
      </ul>
      
    </div>
  )
}

export default Navbar
