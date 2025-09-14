import React, { useContext, useState } from 'react'

import Nav from '../component/Nav'
import Categories from '../Category'
import Card from '../component/Card'
import { food_items } from '../food'
import { dataContext } from '../context/userContext'
import { ImCross } from "react-icons/im";
import Card2 from '../component/Card2'
import { ToastContainer, toast } from 'react-toastify';
import { useSelector } from 'react-redux'
const Home = () => {
 
let {cate,setCate,input,showCart,setShowCart}=useContext(dataContext)
  function filter(category) {
    if (category === 'All') {
      setCate(food_items);
    } else {
      let newList = food_items.filter((item) => item.food_category === category);
      setCate(newList);
    }
  }

 
let items=useSelector(state=>state.cart)

let subtotal=items.reduce((total,item)=>total+item.qty*item.price,0)
let deliveryFee=20;
let taxes=subtotal*0.5/100;
let total=Math.floor(subtotal+deliveryFee+taxes);
  return (
    <div className="bg-slate-200 w-full min-h-[100vh]">
      {/* navbar */}
      <Nav />

      {/* categories filter */}

      {!input? <div className="flex flex-wrap justify-center items-center gap-6 w-full">
        {Categories.map((item, index) => (
          <div
            key={index}
            className="w-[100px] h-[120px] bg-white flex flex-col items-start gap-1 p-5 
justify-start text-[12px] rounded-md font-semibold text-gray-600 shadow-2xl 
hover:bg-green-400 cursor-pointer transition-all duration-300"
            onClick={() => filter(item.name)}
          >
            {item.image}
            {item.name}
          </div>
        ))}
      </div>:null }

      {/* cards */}
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8">
        {cate.length>1
        ?
        cate.map((item) => (
          <Card
            key={item.id}
            name={item.food_name}
            image={item.food_image}
            price={item.price}
            id={item.id}
            type={item.food_type}
          />
        )):<div className='text-center text-4xl text-green-500 font-semibold pt-12'>No Dish Found</div>}
      </div>


{/* CARTS */}

<div className={`w-full flex flex-col items-center overflow-auto md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-2xl p-6 transition-all duration-500  ${showCart?"translate-x-0":"translate-x-full"} `}  >
  <header className='w-[100%] flex justify-between items-center'>
<span className='text-green-400 text-[18px] font-semibold '>Order items</span>
<ImCross className='text-green-400 text-[18px] font-semibold w-[20px] h-[20px] cursor-pointer hover:text-gray-600' onClick={()=>setShowCart(false)} />
  </header>

{/* subcart */}
{items.length>0?
<>
<div className='w-full mt-8 flex flex-col gap-5'>
  {items.map((item) => {
  return (
    <Card2
      key={item.id}
      name={item.name}
      price={item.price}
      image={item.image}
      id={item.id}
      qty={item.qty}
    />
  );
})}

</div>

{/* prices section */}
<div className='w-full border-t-2 border-b-2 border-blue-400 mt-7 flex flex-col gap-2 p-5'>
<div className='w-full flex justify-between items-center  '>
<span className=' text-gray-600  font-semibold text-lg'> Subtotal</span>
<span className='text-green-400 font-semibold  text-lg'>Rs {subtotal}/-</span>
</div>
<div className='w-full flex justify-between items-center  '>
<span className=' text-gray-600  font-semibold text-lg'> Delivery</span>
<span className='text-green-400 font-semibold  text-lg'>Rs {deliveryFee}/-</span>
</div>
<div className='w-full flex justify-between items-center  '>
<span className=' text-gray-600  font-semibold text-lg'> Taxes</span>
<span className='text-green-400 font-semibold  text-lg'>Rs {taxes}/-</span>
</div>
<div>
  </div>
  </div>
  <div className='w-full flex justify-between items-center  '>
<span className=' text-gray-600  font-semibold text-lg'> Total</span>
<span className='text-green-400 font-semibold  text-lg'>Rs {total}/-</span>
</div>

<button className='w-[80%] p-4 bg-green-400 rounded-lg text-white-700 hover:bg-green-300 transition-all mt-9 cursor-pointer' onClick={()=>{toast.success("Order Placed")}}>Place Order</button>
</>
:
<div className='text-center text-2xl text-green-500 font-semibold pt-12 '>
  Empty Cart
  </div>}
</div>
 </div>
  )
}

export default Home
