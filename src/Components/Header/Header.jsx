import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';

const Header = () => {
    return (
        <div className='hidden lg:flex justify-around bg-[#373636] text-white p-5'>
            <div>
                Your first 5 minutes instant call is free.
            </div>
            <button className='flex justify-center items-center gap-3 btn bg-[#3A643B] text-white rounded-3xl border-none shadow-none'>
                <FaPhoneAlt /> Try Instant Free call Now
            </button>
        </div>
    );
};

export default Header;