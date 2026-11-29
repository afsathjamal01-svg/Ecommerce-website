import React, { useContext ,useState, useEffect} from 'react'
import axios from 'axios'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'

const Orders = () => {

const { backendUrl, token,  currency } = useContext(ShopContext)

const [orderData,setorderData] = useState([])

const loadOrderData = async () => {
  try {
 if (!token) {
  return null
 }

 
const response = await axios.post(backendUrl + '/api/order/userorders',{},{headers:{token}})
  
console.log("ORDER ITEMS:", response.data.orders[0].items)
console.log("USER ORDERS RESPONSE:", response.data)
console.log("FIRST ORDER:", response.data.orders[0])
 

if(response.data.success){
  let allOrdersItem = []
   
   const sortedOrders = [...response.data.orders].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  sortedOrders.forEach((order) => {
    order.items.forEach((item) => {

      const orderItem = {
        ...item,
        status: order.status,
        payment: order.payment,
        paymentMethod: order.paymentMethod,
        date: order.date
      }

      allOrdersItem.push(orderItem)
    })
  })

  
  console.log(allOrdersItem)

  setorderData(allOrdersItem) 
 }
  }catch (error) {
console.log(error)
  }
}

useEffect(() =>{
loadOrderData()
},[token])

  return (
    <div className='border-t pt-16'>
      
      <div className='text-2xl'>
        <Title text1={'MY'} text2={'ORDERS'} />

      </div>

      <div>
        {
          orderData.map((item,index) => (
           <div key={index} className='py-4 border-t border-b text-purple-700 flex flex-col md:flex-row md:item-center md:justify-between gap-4'>
               <div className='flex items-start gap-6 text-sm'>
                        <img className='w-16 sm:w-20' src={item.image[0]} alt=""/>
                        <div>
                          <p className='sm:text-base font-medium'>{item.name}</p>
                          <div className='flex items-center gap-3 text-base text-purple-700'>
                               <p>{currency}{item.price}</p>
                               <p>Quantity: {item.quantity}</p>
                            
                            </div>
                            <p className='mt-2'>Date: <span className='text-purple-400'>{new Date(item.date).toDateString()}</span></p>
                             <p className='mt-2'>Payment: <span className='text-purple-400'>{item.paymentMethod}</span></p>
                        
                        </div>
               </div>
               <div className='md:w-1/2 flex justify-between'>
               <div className='flex items-center gap-2'>
                     <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                     <p className='text-sm md:text-base'>{item.status}</p>
               </div>
               <button onClick={loadOrderData} className='border px-4 py-2 text-sm font-medium rounded-sm'>Track Order</button>

               </div>
           </div>

          )
        )}
      </div>
    </div>
  )
}

export default Orders
