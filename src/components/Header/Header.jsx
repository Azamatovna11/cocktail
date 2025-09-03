import React from 'react'
import {Link} from 'react-router-dom'
import "./Header.css"

function Header() {
  return (
    <header className='header'>
        <img src="https://www.thecocktaildb.com/images/logo.png" alt="" />
        <div className='header-right'>
            <Link className='home' to="/">Home</Link>
            <Link className='api' to="/api">Api</Link>
            <input type="text" placeholder='searchx'/>
        </div>
    </header>
  )
}

export default Header
