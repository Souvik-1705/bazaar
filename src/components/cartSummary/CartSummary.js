import React from 'react';
import "./CartSummary.css";

function CartSummary({totalProducts,totalPrice}) {
  return (
    <div className='cart-summary'>
        <h3>Cart Summary</h3>
        <div className='summary-row'>
            <span>Total Items:</span>
            <span>{totalProducts}</span>
        </div>
        <div className='summary-row'>
            <span>Total price:</span>
            <span>{totalPrice}</span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
    </div>
  )
}

export default CartSummary;