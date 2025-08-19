import React, { useState } from 'react'
import bg from "../../assets/bg0.gif";
import "./Home.css";
import { Category } from '../../Category';
import Product from '../../components/product/Product';
import { dummydata } from '../../dummyData';

function Home() {
    const[category,setCategory]=useState(dummydata);
    function filterProducts(category){
        const updatedData=dummydata.filter(item=>item.category===category);
        setCategory(updatedData);
    }
  return (
    <div className='home'>
        <div className='hero-bg'>
            <img src={bg} alt=''/>
        </div>
        <div className='category-section'>
            {Category.slice(0,5).map((cat)=>(
                <div className='category-card'onClick={()=>filterProducts(cat.name)}>
                    <img src={cat.image} alt={cat.name}/>
                    <span>{cat.name}</span>
                </div>
            ))}
        </div>
        <h1>Trending Products</h1>
        <div className='product-section'>
            {category.slice(0,7).map((item)=>(
                <Product name={item.name} price={item.price} image={item.image} id={item.id}/>
            ))}
        </div>
    </div>
  )
}

export default Home;