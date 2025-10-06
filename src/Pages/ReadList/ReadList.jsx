import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoreBook } from '../../Utility/addtoDB';
import SingleBook from '../Book/SingleBook';
const ReadList = () => {

    const [readList, setReadList] = useState([]);

    // State for Sort
    const [sort,setSort] = useState('')

    const data = useLoaderData()

    // console.log(data);

    useEffect(() => {
        const storedBookData = getStoreBook()

        const convertedStoredBookId = storedBookData.map((id) => parseInt(id))

        const myReadList = data.filter((book) => convertedStoredBookId.includes(book.bookId))

        setReadList(myReadList)
    }, [])

    // click function for sort feature 
    const handleSort = (type) => {

        setSort(type)

        if(type === 'pages'){

            const sortByPages = [...readList].sort((a,b) => b.totalPages - a.totalPages)
            setReadList(sortByPages)
            console.log(sortByPages);
        }
    }

    return (
        <div>
            <div className='flex flex-col justify-center '>
                <details className="dropdown mx-auto">
                    <summary className="btn m-1">Sort By : {sort? sort : ''} </summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={()=> handleSort('pages')}>Page</a></li>
                        <li><a onClick={()=> handleSort('rating')}>Rating</a></li>
                    </ul>
                </details>
            </div>
            <Tabs>
                <TabList className={`font-semibold`}>
                    <Tab> Read Book List </Tab>
                    <Tab> My Wish List </Tab>
                </TabList>

                <TabPanel>
                    <h2> Book I Read : {readList.length} </h2>

                    {
                        readList.map(b => <SingleBook key={b.bookId} data={b} />)
                    }
                </TabPanel>
                <TabPanel>
                    <h2> My Wish List </h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;