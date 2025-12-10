import React from 'react';
import SearchBar from '../../Components/SearchBar/SearchBar';
import MobileAppDownload from '../../Components/MobileAppDownload/MobileAppDownload';
import { Outlet } from 'react-router-dom';

const ShopLayout = () => {
    return (
        <div className='bg-primary'>
            <header>
                <SearchBar></SearchBar>
            </header>
            <main>
                <section>
                    <Outlet></Outlet>
                </section>
            </main>
            <footer>
                <MobileAppDownload></MobileAppDownload>
            </footer>
        </div>
    );
};

export default ShopLayout;