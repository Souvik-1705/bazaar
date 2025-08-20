import React from 'react';
import "./Cart.css";
import CartCard from '../../components/cartCard/CartCard';
import {  useSelector } from 'react-redux';
import emptyCart from "../../assets/emptycart.png";
import CartSummary from '../../components/cartSummary/CartSummary';


function Cart() {
    const items=useSelector(state=>state.cart.items);
    const totalPrice=items.reduce((acc,item)=>acc+item.price*item.quantity,0);
    const totalProducts=items.reduce((acc,item)=>acc+item.quantity,0);
    

  return (
    <div className='cart'>
        {items.length===0 ?(
            <div className='empty-cart'>
                <img src={emptyCart} alt=''/>
            </div>
        ):(
            <div className='cartCard-section'>
                {items.map((item)=>(
                    <CartCard name={item.name} image={item.image} price={item.price} quantity={item.quantity} id={item.id}/>
                ))}
            </div>
        )}
            <CartSummary totalProducts={totalProducts} totalPrice={totalPrice}/>
    </div>
  )
}

export default Cart;