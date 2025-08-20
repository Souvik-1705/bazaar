import React from 'react';
import { FaShopify } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { FiShoppingCart } from "react-icons/fi";
import "./Navbar.css";
import { Link, useNavigate } from 'react-router-dom';
import {  useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/AuthSlice';


function Navbar() {
    const items=useSelector(state=>state.cart.items);
    const totalProducts=items.reduce((acc,item)=>acc+item.quantity,0);
    const token=useSelector(state=>state.auth.token);
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const logoutHandler=()=>{
        dispatch(logout());
        navigate("/login");
    }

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

            {token&& (<button onClick={logoutHandler} className='logout-btn'>Logout</button>)}
            
            <Link to="/cart"><div className='cart-box'>
                <FiShoppingCart />
                <span>{totalProducts}</span>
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