import React, { useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/assets'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'


const PlaceOrder = () => {
 
const [method,setMethod] = useState('cod')
const {navigate,backendUrl, token, cartItems, setCartItems, getCartAmount, delivery_fee, products} = useContext(ShopContext)
const [formData, setFormData] = useState({
  firstName:'',
  lastName:'',
  email:'',
  street:'',
  city:'',
  state:'',
  zipcode:'',
  country:'',
  phone:''
})

const onchangeHandler = (event)=> {
  const name = event.target.name;
  const value = event.target.value;

  setFormData(data => ({...data,[name]: value}))

}

const initPay = (order) => {
 

   const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    amount : order.amount,
    currency: order.currency,
    name:'Order Payment',
    description:'Order Payment',
    order_id: order.id,
    reciept:order.receipt,
    handler: async (response) => {
      console.log( response);
      
      try {
        const {data} = await axios.post(backendUrl + '/api/order/verifyRazorpay',response,{headrers:{token}})
        if (data.success) {
          navigate('/orders')
          setCartItems({})
        }
      } catch (error) {
        console.log(error)
        toast.error(error)
      }
    }
   }
   const rzp = new window.Razorpay(options)
   rzp.open()
}

const onSubmitHandler = async (event) => {
  console.log('PLACE ORDER CLICKED')
  event.preventDefault();

   
   
  // Handle form submission logic here
  try {
    let orderItems = []

     for (const items in cartItems) {
    if (cartItems[items] > 0) {

        const itemInfo = products.find(
            product => product._id === items
        )

        if (itemInfo) {
            const productData = structuredClone(itemInfo)
            productData.quantity = cartItems[items]
            orderItems.push(productData)
        }
    }
}
    let orderData = {
      address: formData,
      items: orderItems,
      amount: getCartAmount() + delivery_fee
    }
    
    switch (method) {
      // API Calls for COD
      case'cod':
          const response = await axios.post(backendUrl + '/api/order/place',orderData,{headers:{ token }})
          
          if(response.data.success){
            setCartItems({})
            navigate('/orders')
          } else {
            toast.error(response.data.message)
          }
      break;

      case 'stripe':
         
     const responseStripe = await axios.post(backendUrl + '/api/order/stripe',orderData,{headers:{ token }})
     console.log("STRIPE RESPONSE:", responseStripe.data);
           if (responseStripe.data.success) {
            const {session_url} = responseStripe.data
            window.location.replace(session_url)
           } else {
            toast.error(responseStripe.data.message)
           }

           
      break;


      case 'razorpay':
 
      const responseRazorpay = await axios.post(backendUrl + '/api/order/razorpay' , orderData, {headers:{token}})
      console.log('RAZORPAY RESPONSE:', responseRazorpay.data)
     
      if ( responseRazorpay.data.success) {
        initPay(responseRazorpay.data.order)
       }
      break;


      default: 
      break;
    }



  } catch (error) {
     console.log(error);
        toast.error(error.message);
  }
}

  return (
    <form  onSubmit={(e) => {
    e.preventDefault()
    
    onSubmitHandler(e)
  }} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      {/*-------- -----------Left Side--------------*/}
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
         
         <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>

         </div>
         <div className='flex gap-3'>
       <input required onChange={onchangeHandler} name='firstName' value={formData.firstName} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='First Name'/>
                <input required onChange={onchangeHandler} name='lastName' value={formData.lastName} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Last Name'/>
         </div>
         <input required onChange={onchangeHandler} name='email' value={formData.email} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='Email' placeholder='Email address'/>
         <input required onChange={onchangeHandler} name='street' value={formData.street} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Street'/>
      
      <div className='flex gap-3'>
       <input required onChange={onchangeHandler} name='city' value={formData.city} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='City'/>
       <input required onChange={onchangeHandler} name='state' value={formData.state} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='State'/>
         </div>
      <div className='flex gap-3'>
       <input required onChange={onchangeHandler} name='zipcode' value={formData.zipcode} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Zipcode'/>
       <input required onChange={onchangeHandler} name='country' value={formData.country} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='text' placeholder='Country'/>
         </div>
         

           <input required onChange={onchangeHandler} name='phone' value={formData.phone} className='border border-purple-300 rounded py-1.5 px-3.5 w-full' type='number' placeholder='Phone'/>
      </div>
      {/* -------------- Right Side ------------------ */}
    
    <div className='mt-8'>
      <div className='mt-8 min-w-80'>
       <CartTotal/>
      </div>

      <div className='mt-12'>

        {/* ----------Peyment method selection------------ */}
        <Title text1={'PAYMENT'} text2={'METHOD'}/>
         
         <div className='flex gap-3 flex-col lg:flex-row'>
          
          <div onClick={()=> setMethod('stripe') } className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
            <p  className={`min-w-3.5 h-3.5 border rounded-full ${method === 'stripe'? 'bg-green-400': ''}`}></p>
            <img  className='h-5 mx-4' src={assets.stripe_logo} alt="" />
          </div>
         <div  onClick={()=> setMethod('razorpay')}  className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
            <p  className={`min-w-3.5 h-3.5 border rounded-full ${method === 'razorpay' ? 'bg-green-400' : ''}` }></p>
            <img  className='h-5 mx-6' src={assets.razorpay_logo} alt="" />
          </div>
         
            <div  onClick={()=> setMethod('cod')}  className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
            <p  className={`min-w-3.5 h-3.5  border rounded-full ${method === 'cod' ? 'bg-green-400' : ''}`}></p>
           <p className='text-purple-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
          </div>
         
         </div>
      </div>

<div className='w-full text-end mt-8'>
  <button type='submit'   className='bg-black text-white px-16 py-3 text-sm'>PLACE ORDER</button>

</div>

 
    </div>
    
    
    </form>
  )
}

export default PlaceOrder
