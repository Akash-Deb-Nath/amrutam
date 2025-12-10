import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal p-10 bg-[#DBE3BC]">
                <div>
                    <span className="footer-title">Get in touch</span>
                    <p className="text-sm">support@amrutam.global</p>
                    <p className="text-sm">Amrutam Pharmaceuticals Pvt Ltd.</p>
                    <p className="text-sm">Chitragupt Ganj, Nai Sadak, Lashkar, Gwalior - 474001</p>
                    <p className="text-sm">Phone: +91 9713171999</p>
                    <div className="grid grid-flow-col gap-4 mt-2">
                        <a><i className="fa-brands fa-facebook"></i></a>
                        <a><i className="fa-brands fa-instagram"></i></a>
                        <a><i className="fa-brands fa-youtube"></i></a>
                        <a><i className="fa-brands fa-twitter"></i></a>
                        <a><i className="fa-brands fa-linkedin"></i></a>
                        <a><i className="fa-brands fa-pinterest"></i></a>
                    </div>
                </div>

                <div>
                    <span className="footer-title">Information</span>
                    <a className="link link-hover">About Us</a>
                    <a className="link link-hover">Terms and Conditions</a>
                    <a className="link link-hover">Privacy Policy</a>
                    <a className="link link-hover">Privacy Policy for Mobile Apps</a>
                    <a className="link link-hover">Shipping, Return & Cancellation Policy</a>
                    <a className="link link-hover">International Delivery</a>
                    <a className="link link-hover">For Businesses, Hotels, and Resorts</a>
                </div>

                <div>
                    <span className="footer-title">Newsletter</span>
                    <p className="text-sm mb-2">Subscribe to our Newsletter and join Amrutam Family today!</p>
                    <div className="form-control w-80">
                        <label className="label">
                            <span className="label-text text-neutral-content">Your Email Address</span>
                        </label>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="example@domain.com"
                                className="input input-bordered w-full pr-16"
                            />
                            <button className="btn absolute top-0 right-0 rounded-l-none">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;