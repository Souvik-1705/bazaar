import React from 'react';
import "./Product.css";
import { useDispatch } from 'react-redux';
import { AddItem } from '../../redux/CartSlice';

function Product({name,image,price,id}) {
  const dispatch=useDispatch();
  return (
    <div className='product'>
        <img src={image} alt=''/>
        <div className='product-details'>
            <span className='name'>{name}</span>
            <span className='price'>Rs{price} /-</span>
            <button onClick={()=>dispatch(AddItem({name:name,price:price,image:image,id:id}))}>
              Add+</button>
        </div>
    </div>
  )
}

export default Product;