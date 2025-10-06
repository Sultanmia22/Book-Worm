import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../Utility/addtoDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
 import { ToastContainer, toast } from 'react-toastify';

const MySwal = withReactContent(Swal)


const BookDetails = () => {
    const { id } = useParams()
    const booksId = parseInt(id)
    const data = useLoaderData()
    const singleData = data.find(book => book.bookId === booksId)
    console.log(id, data, singleData);
    const { bookId, bookName, image, author, rating, category, tags, yearOfPublishing, publisher } = singleData
    const handleBookList = (id) => {
        // Store with Id 
        // where to store
        // array of collection
        // if books already exists then show a aleret
        // if book not exist then push in the collection or array 

        Swal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success"
        });

       toast("Wow so easy!");

        addToStoreDB(id)
    }
    return (
        <div className='flex flex-col justify-between w-[340px] mx-auto space-y-3 shadow'>
            <figure className='bg-gray-300 p-3'>
                <img src={image} alt="" className='w-[200px] h-[300px] mx-auto ' />
            </figure>
            <div className='space-y-6 p-5'>
                <div className='flex justify-between items-center'>
                    {
                        tags.map(tag => <button> {tag} </button>)
                    }
                </div>
                <div className='flex justify-between items-center'>
                    <h2> Name : {bookName} </h2>
                    <h2> Cetagory : {category} </h2>
                </div>

                <div>
                    <h2> Author : {author} </h2>
                </div>

                <p> Publisher : {publisher} </p>

                <div className='flex justify-between items-center'>
                    <h2> Year of Publish : {yearOfPublishing} </h2>
                    <h2> Rating : {rating} </h2>
                </div>
                <div className='flex gap-6'>
                    <button onClick={() => handleBookList(bookId)} className='btn'> Mark as Read </button>
                    <button className='btn btn-primary'> Add to WishList </button>
                </div>
            </div>
             <ToastContainer />
        </div>
    );
};

export default BookDetails;