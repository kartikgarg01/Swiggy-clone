import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";


export default function Category() {
    const [category,setcategory]=useState([]);
    const [slide,SetSlide]=useState(0);

    const fetchCategory = async()=>{
        const respone = await fetch("http://localhost:5000/categories");
        const data = await respone.json();
        setcategory(data);
    }

    useEffect(
        ()=>{
            fetchCategory();
        },[]
    )
    // const nextSlide=()=>{
    //      if (category.length - 8 == slide)  return false;
    //     SetSlide(slide+3);
    // }
    // const prevSlide=()=>{
    //      if (slide == 0)  return false;
    //      SetSlide(slide-3);
    // }
    const nextSlide = () => {
    if (category.length - 8 === slide) return false;
    SetSlide(slide + 3);
}

const prevSlide = () => {
    if (slide === 0) return false;
    SetSlide(slide - 3);
}
  return (
    <div className='max-w-[1200px] mx-auto'>
    <div className='flex my-3 items-center justify-between'>
        <div className='text-[20px] font-bold'>What's on your mind</div>
        <div className='flex'>
            <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2' onClick={prevSlide}><FaArrowLeft/></div>
            <div className='cursor-pointer flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2' onClick={nextSlide}><FaArrowRight  /></div>
        </div>

    </div>
       
       <div className='flex overflow-hidden'>
        {
            category.map(
                (cat,index)=>{
                    return(
                        <div style={{
                         transform: `translateX(-${slide * 100}%)`
                    }}
                        key={index} className='w-[150px] shrink-0 duration-500'>
                            <img src={"http://localhost:3000/images/" + cat.image} alt=""/>
                        </div>
                    )
                }
            )
        }
       </div>
       <hr className='m-1 border-1.5' />

    </div>
  )
}
