import React from 'react'
import navbarbuild from './navbarbuild/navbarbuild'
import navbarbanner from './navbarbanner/navbarbanner'
const Navbar = () => {
  return (
    <div className='navbar'>
      <NavbarBuild />
      <NavbarBanner />
    </div>
  )
}
export default Navbar