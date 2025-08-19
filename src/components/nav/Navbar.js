import React from 'react';
import { FaShopify } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import "./Navbar.css";
import { Link } from 'react-router-dom';
import {  useSelector } from 'react-redux';


function Navbar() {
    const items=useSelector(state=>state.cart.items);

  return (
    <div className='nav'>
        <div className='top-nav'>
            <Link to="/"><div className='logo'>
                <span>Bazaar</span>
                <FaShopify />
            </div>
            </Link>
            <form className='search-box'>
                <input type='text'placeholder='Search Items...'/>
                <button><IoSearch /></button>
            </form>
            <Link to="/cart"><div className='cart-box'>
                <FiShoppingCart />
                <span>{items.length}</span>
            </div></Link>
        </div>
        <div className='bottom-nav'>
            <Link to="/"><li>Home</li></Link>
            <Link to="/shop"><li>Shop</li></Link>
            <Link to="/cart"><li>Cart</li></Link>
            <Link to="/contact"><li>Contact</li></Link>
        </div>
    </div>
  )
}

export default Navbar