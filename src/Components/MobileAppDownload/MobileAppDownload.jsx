import React from 'react';
import { BsApple } from 'react-icons/bs';
import { IoLogoGooglePlaystore } from 'react-icons/io5';

const MobileAppDownload = () => {
    return (
        <div className="bg-[#F7F2E8] grid grid-cols-1 md:grid-cols-2 py-20 px-6 md:px-20">

            <div className="col-span-1 p-5 gap-10 items-center">
                <h2 className="text-3xl md:text-4xl font-bold text-[#3A643B]">
                    Download Amrutam Ayurveda App Now
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    The Amrutam Ayurveda App is your one-stop app for all things Ayurveda!
                    Apart from mimicking the website, the app has added benefits.
                </p>

                <div className="grid grid-cols-2 gap-4 mt-6">

                    <div className="flex justify-center items-center p-2 rounded-xl border border-gray-200">
                        <img className='w-20 h-20' src="/assets/chat.png" alt="" />
                        <h4 className=" text-[#3A643B]">
                            Access To Prescriptions
                        </h4>
                    </div>

                    <div className="flex justify-center items-center p-2 rounded-xl border border-gray-200">
                        <img className='w-20 h-20' src="/assets/chat.png" alt="" />
                        <h4 className=" text-[#3A643B]">
                            Track Health Efficiently
                        </h4>
                    </div>

                    <div className="flex justify-center items-center p-2 rounded-xl border border-gray-200">
                        <img className='w-20 h-20' src="/assets/chat.png" alt="" />
                        <h4 className=" text-[#3A643B]">
                            Direct Chat With Doctors
                        </h4>
                    </div>

                    <div className="flex justify-center items-center p-2 rounded-xl border border-gray-200">
                        <img className='w-20 h-20' src="/assets/chat.png" alt="" />
                        <h4 className=" text-[#3A643B]">
                            In-App Reminders For Consultations
                        </h4>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center p-8">
                    <div className="flex flex-wrap gap-4 justify-center">
                        {/* Google Play Button */}
                        <a
                            href="#"
                            className="group flex items-center gap-3 bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                        >
                            <IoLogoGooglePlaystore className="w-8 h-8 fill-white" />
                            <div className="text-left">
                                <div className="text-xs font-light">GET IT ON</div>
                                <div className="text-xl font-semibold">Google Play</div>
                            </div>
                        </a>

                        {/* App Store Button */}
                        <a
                            href="#"
                            className="group flex items-center gap-3 bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                        >
                            <BsApple className="w-8 h-8 fill-white" />
                            <div className="text-left">
                                <div className="text-xs font-light">Download on the</div>
                                <div className="text-xl font-semibold">App Store</div>
                            </div>
                        </a>
                    </div>
                </div>


            </div>
            <div className="md:ml-30 col-span-1 flex flex-col justify-center items-center gap-5">
                <div className='flex justify-center items-center gap-5'>
                    <img className='w-30 md:w-40' src="/assets/Picture5.png" alt="" />
                    <img className='w-40 md:w-60' src="/assets/Picture7.png" alt="" />
                </div>
                <div>
                    <img className='w-30 md:w-40' src="/assets/Picture6.png" alt="" />
                </div>
            </div>
        </div>

    );
};

export default MobileAppDownload;