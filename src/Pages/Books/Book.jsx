import { Suspense } from "react";
import SingleBook from "../Book/SingleBook";


const Book = ({data}) => {
    console.log(data);
    return (
        <div>
            <h1 className='text-3xl font-bold text-center'> Books </h1>
            <Suspense>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden ">
                    {
                        data.map((data) => <SingleBook key={data.bookId} data={data} />)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Book;