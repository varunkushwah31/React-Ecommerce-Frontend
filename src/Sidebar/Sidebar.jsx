import React from 'react'
import "./sidebar.css";
import Category from './Category/Category';
import Colors from './Colors/Colors';
import Price from './Price/Price';
const Sidebar = ({handleChange}) => {
    
  return (
    <>
        <section className='sidebar'>
            <div className="logo-container">
                <h1>🛒</h1>
            </div>
            <Category handleChange={handleChange} ></Category>
            <Price handleChange={handleChange}></Price>
            <Colors handleChange={handleChange}></Colors>
        </section>
    </>
  )
}

export default Sidebar