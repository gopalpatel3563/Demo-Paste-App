//paste app
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row place-content-center gap-4 py-4 bg-blue-950 hover:marker:' >
      <NavLink 
      to="/">
        Home
      </NavLink>
      
      <NavLink
      to="/pastes">
        Pastes
      </NavLink>
    </div>
  )
}

export default Navbar