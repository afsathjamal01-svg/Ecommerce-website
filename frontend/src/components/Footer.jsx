import React from 'react'
import {assets} from '../assets/assets'

const Footer = () => {
  return (
    <div >
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>      
         <div>
            <img src={assets.logo} className='mb-5 w-10' alt="" />
         
         <p className='w-full md:w-2/3 text-purple-800 '>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odit vero deleniti molestias explicabo ipsum, reprehenderit dolorem voluptatem. Labore, facere ipsa odio unde possimus excepturi, magni maiores perferendis quaerat voluptatem voluptates.
         </p>
        </div>
        
        
          <div className='text-purple-800'>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-purple-800'>
                <li>Home</li>
                <li>About us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
          </div>
      
      <div className='text-purple-800'>
        <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
        <ul className='flex flex-col gap-1 text-purple-600' >
            <li>+1-272-456-7890</li>
            <li>contact@purplejewellery.com</li>
        </ul>
      </div>
      
      </div>
     
      <div>
        <hr />
        <p className='py-5 text-sm text-center text-purple-800'>Copyright 2026 @purple.com - All Right Reserved.</p>
      </div>
      
    </div>
  )
}

export default Footer
