import React from 'react';
import { FaRegCircleUser } from 'react-icons/fa6';
import { FiPhone, FiShoppingCart } from 'react-icons/fi';
import { IoIosNotificationsOutline } from 'react-icons/io';
import { IoWalletOutline } from 'react-icons/io5';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='bg-primary flex justify-between items-center px-3 md:grid md:grid-cols-12'>
            <div className='hidden md:flex justify-center items-center mb-20 gap-3 col-span-3'><FiPhone />+91 9826352321</div>
            <div className='flex justify-center items-center col-span-6 gap-3 md:flex-col-reverse'>
                <div className="navbar">
                    <div className="navbar-start">
                        <div className="dropdown md:hidden">
                            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                                <NavLink to='/' className='text-[#3A643B] font-bold'>Home</NavLink>
                                <NavLink to='/findDoctors' className='text-[#3A643B] font-bold'>Find Doctors</NavLink>
                                <NavLink to='/labTests' className='text-[#3A643B] font-bold'>Lab Tests</NavLink>
                                <NavLink to='/shop' className='text-[#3A643B] font-bold'>Shop</NavLink>
                                <NavLink to='/forum' className='text-[#3A643B] font-bold'>Forum</NavLink>
                                <NavLink to='/aboutUs' className='text-[#3A643B] font-bold'>About Us</NavLink>
                                <div className='flex items-center gap-2'><FiPhone />+91 9826352321</div>
                            </ul>
                        </div>
                    </div>
                    <div className="navbar-center hidden md:flex">
                        <div className="nav flex gap-5 px-1">
                            <NavLink to='/' className='text-[#3A643B] font-bold'>Home</NavLink>
                            <NavLink to='/findDoctors' className='text-[#3A643B] font-bold'>Find Doctors</NavLink>
                            <NavLink to='/labTests' className='text-[#3A643B] font-bold'>Lab Tests</NavLink>
                            <NavLink to='/shop' className='text-[#3A643B] font-bold'>Shop</NavLink>
                            <NavLink to='/forum' className='text-[#3A643B] font-bold'>Forum</NavLink>
                            <NavLink to='/aboutUs' className='text-[#3A643B] font-bold'>About Us</NavLink>
                        </div>
                    </div>
                    <div className="navbar-end">
                    </div>
                </div>
                <div><img src="../../../public/assets/logo.png" alt="" /></div>
            </div>
            <div className='col-span-3 flex justify-center items-center gap-5 ml-10 md:mt-20'>
                <IoWalletOutline size={25} />
                <FiShoppingCart size={25} />
                <Link to='/login' className='btn bg-[#3A643B] text-white'>Login</Link>
            </div>
        </div>
    );
};

export default Navbar;