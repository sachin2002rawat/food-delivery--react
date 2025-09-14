import React,{useContext, useEffect} from 'react'
import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdShoppingBag } from "react-icons/md";
import { dataContext } from '../context/userContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';
const Nav = () => {
  let {input,setInput,cate,setCate,showCart,setShowCart}=useContext(dataContext);
  useEffect(() => {
  let newList = food_items.filter((item) =>
    item.food_name.toLowerCase().includes(input.toLowerCase())
  );
  setCate(newList);
}, [input]);

let items=useSelector(state=>state.cart)
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 
md:px-8'>
      <div className='w-[60px] h-[60px] bg-white flex justify-center 
items-center rounded-md shadow-4xl'>
     <IoFastFood className='w-[30px] h-[30px] text-green-500' />
      </div>

      <form className='w-[40%] md:w-[70%] h-[60px] bg-white flex items-center 
px-5 gap-[20px] shadow-2xl  rounded-md ' onSubmit={(e)=>e.preventDefault()}
>
       <FaSearch className='text-green-500  w-[20px] h-[20px]'  />
       <input type="text" placeholder='search Items...' className='w-[100%] 
outline-none text-[16px] md:text-[20px]' onChange={(e)=>setInput(e.target.
value)} value={input}/>
      </form>
      <div className='w-[60px] h-[60px] bg-white flex justify-center 
items-center rounded-md relative' onClick={()=>{setShowCart(true)}}>
         <span className='absolute top-0 right-3 font-semibold text-green-400 
text-[18px]'>{items.length}</span>
     <MdShoppingBag className='w-[30px] h-[30px] text-green-500 cursor-pointer shadow-3xl' />
    
      </div>
    </div>
  )
}

export default Nav
