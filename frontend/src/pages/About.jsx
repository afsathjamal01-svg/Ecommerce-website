import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
          
          <div className='my-10 flex flex-col md:flex-row gap-16'>
            <img  className=' w-full md:max-w-[450px]'   src={assets.about_img} alt=""/>
             <div className='flex flex-col justify-center gap-6 md:w-2/4 text-purple-600'>
               <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sapiente repellendus esse distinctio quibusdam, quia saepe laudantium corporis eveniet temporibus, reprehenderit quasi illum, sit voluptates dolorem? Ratione, neque. Vitae, ex nulla!</p>
               <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quam corporis placeat harum, dolorum vero tenetur saepe ipsam provident sint in repellendus autem, tempore laudantium nisi, deserunt ullam cum! Consequatur, temporibus!</p>
              <b className='text-purple-800'>Our Mission</b>
             <p>Our mission is to celebrate life’s most meaningful moments by crafting timeless, high-quality jewelry that honors personal milestones, combines exceptional artistry with premium materials, and creates wearable heirlooms to be cherished for generations." </p>
             </div>
          </div>
          <div className='text-xl py-4'>
             <Title text1={'WHY'} text2={'CHOOSE US'}/>
          </div>
          <div className='flex flex-col md:flex-row text-sm mb-20'>
             <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                 <b>Quality Assurance:</b>
                 <p className='text-purple-600'>"Every piece of our jewelry undergoes a rigorous, multi-point inspection process before it ever reaches your hands. Our certified gemologists carefully examine each stone for clarity, cut, and setting security. We test every clasp, solder, and prong to ensure your jewelry is not only breathtakingly beautiful but structurally sound enough to last for generation</p>
             </div>
             <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                 <b>Conveniance:</b>
                 <p className='text-purple-600'>Shopping for fine jewelry online should never feel stressful. That is why we remove all the guesswork with our 100% risk-free convenience policy. Enjoy complimentary premium shipping, flexible interest-free payment plans, and a completely stress-free return policy. If the fit or style isn't absolutely perfect, we make exchanges effortless </p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                 <b> Exceptional Customer Support:</b>
                 <p className='text-purple-600'>"We don’t just sell jewelry; we build relationships. Our dedicated team of personal jewelry concierges is here to assist you with every decision. Whether you need expert advice on selecting the perfect engagement stone, assistance finding your exact ring size, or custom design guidance, we provide a warm, personalized luxury boutique experience right from the comfort of your home."</p>
          
      </div>
      </div>

      <NewsLetterBox/>
      
    </div>
    </div>
  )
}

export default About
