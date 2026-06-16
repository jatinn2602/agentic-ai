import assets from '../assets/assets'
import Title from './Title'

const ContactUs = () => {
  return (
    <div id='contact-us' className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 text-gray-700 dark:text-white pt-30 pb-30 dark:bg-gray-900'>
        <Title title="Reach Out to Us" desc='From Strategy to execution, we craft digital solutions that move your buisness forward. '/>
        <form className='grid sm:grid-cols-2 gap-2 sm:gap-5 max-w-2xl w-full'>
          <div>
            <p className='mb-2 text-sm font-medium'>Your Name</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 '>
              <img src={assets.person_icon} alt="" />
              <input type="text" placeholder='Enter Your Name' className='w-full p-3 text-sm outline-none' required/>
            </div>
          </div>
           <div>
            <p className='mb-2 text-sm font-medium'>Your Email-Id</p>
            <div className='flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600 '>
              <img src={assets.email_icon} alt="" />
              <input type="email" placeholder='Enter Your Email' className='w-full p-3 text-sm outline-none' required/>
            </div>
          </div>
          <div className='sm:col-span-2'>
            <p className='mb-2 text-sm font-medium'>Message</p>
            <textarea rows={8} placeholder='Enter Your Message' className='w-full p-3 text-sm outline-none rounded-lg border border-gray-400 dark:border-gray-600'></textarea>
          </div>
          <button type="submit" className='w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 translate-all'>
            Submit <img src={assets.arrow_icon} alt="" />
          </button>
        </form>

    </div>
  )
}

export default ContactUs