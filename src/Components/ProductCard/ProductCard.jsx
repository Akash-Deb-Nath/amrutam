import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { GoDotFill } from 'react-icons/go';
import { IoMdAdd } from 'react-icons/io';
import { MdOutlineCurrencyRupee } from 'react-icons/md';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { id, title, price, quantity, rating, reviews, image } = product;
    return (
        <Link to={`product-details/${id}`} className="card h-150 w-75 my-5">
            <figure className="flex justify-center items-center">
                <img
                    src={image}
                    alt={title}
                    className="h-full object-contain"
                />
            </figure>
            <div className="card-body">
                <h2>{title}</h2>
                <div className='flex items-center gap-3'>
                    <div className='flex items-center'>
                        <MdOutlineCurrencyRupee /> {price.toFixed(2)}
                    </div>
                    <GoDotFill />{quantity}
                </div>
                <div className="flex justify-between items-center">
                    <div className="flex items-center justify-center text-yellow-500 text-xl">
                        {Array.from({ length: 5 }, (_, i) =>
                            i < Math.floor(rating)
                                ? <AiFillStar />
                                : <AiOutlineStar />
                        )} <span className="text-accent ml-1 text-sm">{rating} ({reviews})</span>
                    </div>
                    <div className="card-actions justify-end">
                        <button className="btn bg-[#3A643B] text-white"><IoMdAdd /></button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;