import React, { useState } from 'react'
import { PiCaretDownBold } from "react-icons/pi";
import { IoIosSearch } from "react-icons/io";
import { BiSolidOffer } from "react-icons/bi";
import { IoMdHelpCircle } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import { MdOutlineShoppingCart } from "react-icons/md";






export default function Header() {
    const [toogle,setToggle]=useState(false)

    const showSideMenu=()=>{
        console.log("hii");
        
        setToggle(true)
    }

    const hideSideMenu=()=>{
        setToggle(false);
    }

    return (
        <>
        <div className='black-overlay w-full h-full fixed duration-500' onClick={hideSideMenu} style={{
            opacity: toogle ? 1:0,
            visibility: toogle ? "visible" : "hidden"
        }}>  
            <div onClick={(e)=>{
                e.stopPropagation();
            }
            }
            className='w-[500px] bg-white h-full absolute duration-[400ms] ' style={{
                left: toogle? '0%' : '-100%'
            }} 
            >

            </div>

        </div>

    <header className='p-[15px] shadow-xl sticky top-0 bg-white z-[9999]'>
        <div className='max-w-[1200px] mx-auto flex items-center'>
            <div className='w-[100px]'>
                <img src="images/logo.png" alt=""  className='w-full'/>
            </div>
            <div className=''>
              <span className='font-bold border-b-[3px] border-[black]'>Ratanada</span> Jodhpur, Rajasthan,
               India  <PiCaretDownBold onClick={showSideMenu} className='font-bold inline text-[0.9rem] text-[#fc8019]'/>
            </div>

            
                <nav className='flex list-none gap-10 ml-auto font-semibold'>
                    <li className='flex items-center gap-1.5'>
                        <IoIosSearch />
                        Search
                    </li>
                    <li className='flex items-center gap-1.5'>
                        <BiSolidOffer/>
                        Offers
                    </li>
                    <li className='flex items-center gap-1.5'>
                        <IoMdHelpCircle/>
                        Help
                    </li>
                    <li className='flex items-center gap-1.5'>
                        <FaRegCircleUser/>
                        Sign in
                    </li>
                    <li className='flex items-center gap-1.5'>
                        <MdOutlineShoppingCart/>
                        Cart
                    </li>

                </nav>
            
        </div>
    </header>
    </>
  )
}
