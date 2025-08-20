import React, { useState } from 'react';
import "./Product.css";
import { useDispatch } from 'react-redux';
import { AddItem } from '../../redux/CartSlice';

function Product({name,image,price,id}) {
  const[isAdded,setIsAdded]=useState(false);
  const dispatch=useDispatch();

  const handleAdd=()=>{
    dispatch(AddItem({name,price,image,id}));
    setIsAdded(true);
  }
  setTimeout(()=>{
    setIsAdded(false);
  },2000);

  return (
    <div className='product'>
        <img src={image} alt=''/>
        <div className='product-details'>
            <span className='name'>{name}</span>
            <span className='price'>Rs{price} /-</span>
            <button onClick={handleAdd} className={isAdded ?"added-btn":""}>
              {isAdded ? "Added ✓": "Add+"}</button>
        </div>
    </div>
  )
}

export default Product;