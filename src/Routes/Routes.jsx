import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Hoom from '../Pages/Hoom/Hoom';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';


const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage />,

        children: [
            {
                index: true,
                path: '/home',
                loader:()=> fetch('/booksData.json'),
                Component: Hoom,
            },
            {
                path:'/about',
                Component:About,
            },

            {
                path:'/readlist',
                loader:()=> fetch('/booksData.json'),
                Component:ReadList
            },

            {
                path:'/bookDetails/:id',
                loader: ()=> fetch('/booksData.json'),
                Component:BookDetails,
            }
        ]
    },
]);
export default router;