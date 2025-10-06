import React from 'react';
import bookImg from '../../assets/books.jpg'
const Banner = () => {
    return (
        <div className='flex justify-around items-center py-16 px-6'>
            <div>
                <h1 className='text-3xl font-bold my-3'>Discover Your Next Great Read. Join the Community of Passionate Bookworms</h1>
                <button className='btn btn-primary'>Test Test</button>
            </div>

            <div>
                <img src={bookImg} alt="" className='rounded-lg'/>
            </div>
        </div>
    );
};

export default Banner;