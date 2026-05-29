import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone } from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  return (
    <div className='flex bg-blue-800 text-yellow-600 weight-bold text-xl justify-around items-center display-flex padding-20 text-center padding-right-40 color-white align-items-center'>
      <div className=''>
        <h1 className='  text-2xl font-bold'>TURBO Shine </h1>
        <h1>Car Wash</h1>
      </div>
      <div>
        <ul className='flex gap-10 justify-center text-lg font-bold text-white  '>
          <li>Home</li>
          <li>Brands</li>
          <li>Pricing</li>
          <li>Contact</li>
          <li>Services</li>
          <li>Book Services</li>

        </ul>

      </div>
      <div>
        <div className='flex items-center gap-4 text-border-2 border-violet-950 border-solid border-2 rounded-lg p-2 bg-orange-500 text-white font-bold  '>
          <FontAwesomeIcon icon={faPhone} />
          <h1>Contact Us</h1>
        </div>

      </div>
    </div>
  )
}

export default Navbar
