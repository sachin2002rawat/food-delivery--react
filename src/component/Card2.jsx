import React from 'react'
import image1 from '../assets/image1.avif'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DescrementQty, IncrementQty, RemoveItem } from '../redux/cartSlice';
const Card2 = ({name,id,price,image,qty}) => {
  let dispatch=useDispatch();
  return (
    <div className='w-full h-[120px] shadow-2xl  p-2 flex justify-between'>
        {/* left */}
      <div className='w-[60%] h-full  flex gap-4'>
  <div className='w-[60%] h-full overflow-hidden'>
    <img src={image} alt="" className='object-cover rounded-lg' />
  </div>
  <div className='w-[40%] h-full flex flex-col gap-3'>
    <div className='text-lg text-gray-600 font-semibold'>{name}</div>
    <div className='w-[100px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-2xl font-semibold border-2 border-green-400  text-xl'>
        <button className='w-[30%] h-full bg-red-500 flex justify-center items-center text-green-400 hover:bg-gray-500' onClick={()=>{qty>1?dispatch(DescrementQty(id)):1}}>-</button>
        <span className='w-[40%]  h-full bg-slate-300 flex justify-center items-center text-green-400  '>{qty}</span>
        <button className='w-[30%] h-full  flex justify-center bg-red-500 items-center hover:bg-gray-500 text-green-400' onClick={()=>dispatch(IncrementQty(id))}>+</button>
    </div>
  </div>
      </div>

{/* right */}

  <div className='flex flex-col  justify-start item-end gap-6 '>
  <span className='text-xl text-green-400 font-semibold'>Rs 499/-</span>
  <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-500 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))} />
  </div>

    </div>
  )
}

export default Card2
