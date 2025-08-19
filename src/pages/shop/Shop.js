import React, { useState } from 'react';
import { Category } from '../../Category';
import "./Shop.css";
import { dummydata } from '../../dummyData';
import Product from '../../components/product/Product';
import { FaShopify } from 'react-icons/fa';

function Shop() {
    const[category,setCategory]=useState(dummydata);
        function filterProducts(category){
            if(category==="All"){
                setCategory(dummydata);
            }else{
                const updatedData=dummydata.filter(item=>item.category===category);
                setCategory(updatedData);
            }
        }
    return (
        <div className='shop'>
            <div className='heading'>
                <span>Shop</span>
                <FaShopify />
            </div>
            <div className='category-section'>
                {Category.map((cat) => (
                    <div className='category-card' onClick={() => filterProducts(cat.name)}>
                        <img src={cat.image} alt={cat.name} />
                        <span>{cat.name}</span>
                    </div>
                ))}
            </div>
            <div className='product-section'>
            {category.map((item)=>(
                <Product name={item.name} price={item.price} image={item.image} id={item.id}/>
            ))}
        </div>
        </div>
    )
}

export default Shop