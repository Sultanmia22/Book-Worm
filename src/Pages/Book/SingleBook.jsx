import React from 'react';
import { IoIosStarHalf } from "react-icons/io";
import { Link } from 'react-router';
const SingleBook = ({ data }) => {
    const { bookId, bookName, image, author, rating, category, tags, yearOfPublishing, publisher,totalPages } = data
    return (
        <Link to={`/bookDetails/${bookId}`} key={bookId}>
            <div className="card bg-base-100 w-96 shadow-sm border border-gray-300">
                <figure className='p-3 bg-[#dfe6e9]'>
                    <img
                        src={image}
                        alt="Shoes" className='h-[300px] w-[180px] object-cover rounded-lg mx-auto' />
                </figure>
                <div className="card-body">
                    <div className='flex justify-between items-center'>
                        {
                            tags.map(tag => <button key={bookId}>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary"> {totalPages} </div>
                    </h2>
                    <p> Book Buy : {publisher} </p>

                    <div className='border-2 border-dashed my-3'></div>

                    <div className="card-actions justify-end">
                        <div className="badge badge-outline"> {category} </div>
                        <div className="badge badge-outline"> {rating} <IoIosStarHalf /> </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default SingleBook;