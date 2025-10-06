
import { useLoaderData } from 'react-router';
import Banner from '../../Components/Banner/Banner';
import Book from '../Books/Book';

const Hoom = () => {
  const data = useLoaderData()
  console.log(data);  
    return (
        <div>
           <Banner/>
           <Book data={data} />
        </div>
    );
};

export default Hoom;