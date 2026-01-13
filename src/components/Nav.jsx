import React from 'react'
import {Link} from 'react-router-dom'

const Nav = () => {
  return (
    <div className='nav'>
        <h1>Sheriyans</h1>
        <div className="link">
           <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/cources">Cources</Link>
       

        </div>
    </div>
  )
}

export default Nav