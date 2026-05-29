import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import sideImg from '../assets/image.png'

const Main = () => {
    return (
        <div className='flex justify-between  p-10'>
            <div className=''>
                <h1 className='font-bold text-3xl mt-10 text-orange-600'>Premium Car & Bike Washing Services</h1>
                <p className='pt-3 mt-4'>

                    Give Your Vehicle the Shine It Deserves

                    We provide professional car and bike washing, detailing, polishing, foam cleaning, interior cleaning, and ceramic protection services using premium-quality products and advanced equipment. Our expert team ensures your vehicle looks clean, shiny, and fresh after every wash.</p>
                <div>


                    <div className='flex justify-between w-1/2'>
                        <div className='flex items-center gap-4 mt-5'>
                            <FontAwesomeIcon icon={faCheck} />

                            <div>

                                <h1>500+ Bike</h1>
                                <p>Serviced

                                </p>
                            </div>

                        </div>
                        <div>
                            <div className='flex items-center gap-4 mt-5'>
                                <FontAwesomeIcon icon={faCheck} />

                                <div>

                                    <h1>500+ Bike</h1>
                                    <p>Serviced

                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div className=''>
                <img src={sideImg} alt="Side Image" />

            </div>

        </div>

    )
}

export default Main
