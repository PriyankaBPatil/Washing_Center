import React from 'react'

const TrendingCategories = () => {
    return (
        <div >
            <div className='flex text-weight-bold text-2xl m-8 '>
                <h1 className='text-2xl font-bold caret-amber-700'>Trending Categories</h1>
            </div>
            <div className='card m-8'>
                <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 text-lg font-medium'>

                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/edef5e4a-b151-4bca-8900-c38562c51c1d.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=b8adc6d286e84d4d302e1b3c12e28ea69844ac5431e283f8e4a4d7eb8b4961c3&X-Amz-SignedHeaders=host' alt='Car Wash' />
                        <h1 className='mt-4'>Car Wash</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/86979469-4943-49d2-8875-83f750bc43ba.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=d370010845dde0d1d10d347a09cb01bbc8d0d455130d4b08eeed5636be06123f&X-Amz-SignedHeaders=host' alt='Waterless Wash' />
                        <h1 className='mt-4'>Waterless Wash</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/e9ef96a6-6aa9-422d-b424-fe62bd81364d.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=7a05b0678d9a6f9eb8f98fecc273edf2db1e673eabc906dd071527b107dd6fb0&X-Amz-SignedHeaders=host' alt='Interior Cleaning' />
                        <h1 className='mt-4'>Interior Cleaning</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/6ae9286e-aa1e-438a-85a9-5b18ed6ba910.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=268d8e4c251f7d802e7b75f6469eb1c6aaa6453116b4a15aff21e171b51266d4&X-Amz-SignedHeaders=host' alt='Combo Car Wash Package' />
                        <h1 className='mt-4'>Combo Car Wash Package</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/8c68027e-a90b-456f-aff5-9600a563646f.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=07e1666b14da6b49ad512578497e6e0c7e84c5e2d3d1221d4f260fe5bd4d2680&X-Amz-SignedHeaders=host' alt='PEXA Restoration Wash' />
                        <h1 className='mt-4'>PEXA Restoration Wash</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/90fbd305-a48d-42fd-ade8-3339e7cb539e.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=b472b7a4fdcac7c9ab608fd5c5146a0c1efae15961dbb4a46dc2ca540baba36f&X-Amz-SignedHeaders=host' alt='Other Car Detailing Services' />
                        <h1 className='mt-4'>Other Car Detailing Services</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/0f124df5-268e-45d0-9c99-5d076d13bdc2.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=2efba591b374e9e99b29e581b836c775997b949d02809f6e308f872774d0020d&X-Amz-SignedHeaders=host' alt='Bike Wash' />
                        <h1 className='mt-4'>Bike Wash</h1>
                    </div>
                    </li>
                    <li className='border-2 border-gray-300 rounded-lg p-4 hover:bg-gray-100 cursor-pointer'>
                        <div>
                        <img className='rounded-2xl w-full object-cover' src='https://carclenx-bucket1.s3.ap-south-1.amazonaws.com/049bd940-e3d3-47c3-bc6f-0cd3dd2bf1eb.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAWOOXTYADDGVKJAXL%2F20260528%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20260528T101428Z&X-Amz-Expires=600000&X-Amz-Signature=2a372d5c14b3b976bef0c3af76e2cd5de3ca448be463135684de016cede70d4e&X-Amz-SignedHeaders=host' alt='Pexa Bike Detailing Studio' />
                        <h1 className='mt-4'>Pexa Bike Detailing Studio</h1>
                    </div>
                    </li>
                   
                </ul>
            </div>

        </div>
    )
}

export default TrendingCategories
