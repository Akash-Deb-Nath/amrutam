import React, { Suspense } from 'react';
import Products from '../../Components/Products/Products';
import SearchBar from '../../Components/SearchBar/SearchBar';
import MobileAppDownload from '../../Components/MobileAppDownload/MobileAppDownload';

const Shop = () => {
    const productPromise = fetch('/dummyData.json')
        .then(res => res.json());
    return (
        <div className='bg-primary'>
            <Suspense fallback={
                <div>
                    <h1 className='ml-55 mt-5 text-2xl font-semibold'>Summer Collection</h1>
                    <div className="flex justify-center items-center h-32">
                        <span className="loading loading-spinner text-black"></span>
                    </div>
                </div>
            }  >
                <Products productPromise={productPromise} />
            </Suspense>
        </div>
    );
};

export default Shop;