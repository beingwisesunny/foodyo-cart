import React from 'react'
import { FaShoppingCart,FaHamburger } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'
import "./Navbar.css"

const Navbar = ({search,setSearch}) => {
  return (
    <nav className="navbar">
        <h1><FaHamburger />Foodyo Cart</h1>

        <div className='search'><FiSearch className='search-icon'/>
          <input type="text" placeholder='Search for food...' value={search} onChange={(e)=> setSearch(e.target.value)} />
        </div>
        <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>Offers</li>
            <li>Contact</li>
        </ul>
        <button className='cart-btn'><FaShoppingCart/>Cart</button>
    </nav>
  )
}

export default Navbar
