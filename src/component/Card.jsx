import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import {useDispatch} from 'react-redux'
import { AddItem } from '../redux/cartSlice';
import { ToastContainer, toast } from 'react-toastify';
const Card = ({name,image,id,price,type}) => {
  let dispatch=useDispatch()
  return (
    <div className='w-[260px] h-[390px] bg-white p-3 rounded-lg flex flex-col gap-5 shadow-2xl hover:border-2 
border-green-400'>
      <div className='w-[100%] h-[100%] overflow-hidden'>
 <img src={image} alt="" className='object-cover' />
      </div>

      <div className='text-2xl font-semibold '>
{name}
      </div>

      <div className='w-full flex justify-between items-center'>
 <div className='text-lg font-bold text-green-500'>Rs {price}/-</div>
 <div className='flex justify-center items-center gap-2 text-green-500 text-lg font-semibold'>{type==="veg"?
<LuLeafyGreen />:<GiChickenOven />} <span>{type}</span></div>
      </div>
  
  <button className='w-full p-4 bg-green-400 rounded-lg text-white-700 hover:bg-green-300 transition-all 
cursor-pointer' onClick={()=>{dispatch(AddItem({id:id,name:name,price:price,image:image,qty:1}));
toast.success("Item Added")
}
} >Add to dish</button>



    </div>
  )
}

export default Card
