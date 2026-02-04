import React from 'react'
import { FiHeart } from 'react-icons/fi'
import { AiOutlineShoppingCart,AiOutlineUserAdd } from 'react-icons/ai'
import "./nav.css"
const Nav = () => {
  return (
    <nav>
        <div className='nav-container'>
            <input type="text" className='search-input' placeholder='Enter Your search shoes' />
        </div>
        <div className="profile-container">
            <a href="#">
                <FiHeart className='nav-icons'/>
            </a>
            <a href="#">
                <AiOutlineShoppingCart className='nav-icons' />
            </a>
            <a href="$">
                <AiOutlineUserAdd className='nav-icons' />
            </a>
        </div>
    </nav>
  )
}

export default Nav