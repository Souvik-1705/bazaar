import React from 'react';
import { RiDeleteBin5Line } from "react-icons/ri";
import "./CartCard.css";
import { useDispatch } from 'react-redux';
import { DecreaseQuantity, IncreaseQuantity, RemoveItem } from '../../redux/CartSlice';

function CartCard({name,image,price,quantity,id}) {
    const dispatch=useDispatch();
  return (
    <div className='cartCard'>
        <div className='left-card'>
            <img src={image}alt={name}/>
            <div className='name-price'>
                <span>{name}</span>
                <span>{price}</span>

                <div className='quantity-control'>
                <button onClick={()=>dispatch(DecreaseQuantity(id))} className='decrease-btn'>-</button>
                <span className='quantity'>Quantity:{quantity}</span>
                <button onClick={()=>dispatch(IncreaseQuantity(id))} className='increase-btn'>+</button>
                </div>

            </div>
        </div>
        <div className='right-card'>
            <button onClick={()=>dispatch(RemoveItem(id))}>Remove <RiDeleteBin5Line /></button>
            
        </div>
    </div>
  )
}

export default CartCard