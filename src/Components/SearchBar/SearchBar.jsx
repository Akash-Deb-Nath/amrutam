import React from 'react';
import { LuShoppingBag } from 'react-icons/lu';

const SearchBar = () => {
    return (
        <div className="bg-[url('/assets/bg.png')] bg-cover bg-center h-48 w-full flex flex-col gap-5 justify-center items-center">
            <h2 className='text-3xl font-bold'>Store</h2>
            <div className="flex items-center gap-5">
                <label className="input rounded-2xl border-0">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search for kuntal care" />
                </label>
                <LuShoppingBag size={25} className='btn rounded-b-md p-2' /></div>
        </div >
    );
};

export default SearchBar;