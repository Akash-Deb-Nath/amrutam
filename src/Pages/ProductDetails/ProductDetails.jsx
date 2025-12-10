import React, { useState } from "react";
import { AiFillStar, AiOutlineStar } from "react-icons/ai";
import { FaChevronRight } from "react-icons/fa";
import { MdOutlineCurrencyRupee } from "react-icons/md";
import { useLoaderData, useParams } from "react-router-dom";
import AddToCart from "../../Components/AddToCart/AddToCart";
import KeyIngredients from "../../Components/KeyIngredients/KeyIngredients";
import CommonlyAskedQuestions from "../../Components/CommonlyAskedQuestions/CommonlyAskedQuestions";

const ProductDetails = () => {
    const [active, setActive] = useState(0);
    const products = useLoaderData();
    const { id } = useParams();
    const product = products.find(product => product.id == id);
    const { title, price, quantity, rating, reviews, image } = product;
    const images = [image, image, image];
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-10">
            <div className="flex flex-col items-center gap-6">
                <div className="relative md:w-1/2">
                    <img
                        src={images[active]}
                        alt="Main"
                        className="w-full h-[350px] object-cover rounded-xl"
                    />
                    <button
                        onClick={() => setActive((prev) => (prev + 1) % images.length)}
                        className="btn btn-circle btn-sm absolute right-2 top-1/2 -translate-y-1/2 bg-[#3A643B] text-white border-0"
                    >
                        <FaChevronRight />
                    </button>
                </div>

                <div className="flex gap-3">
                    {images.map((img, i) => (
                        <div
                            key={i}
                            onClick={() => setActive(i)}
                            className={`cursor-pointer rounded-xl overflow-hidden ${active === i ? "opacity-100 border-blue-500" : "opacity-50"
                                }`}
                        >
                            <img
                                src={img}
                                className="w-29 h-29 object-cover"
                                alt={`thumbnail-${i}`}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT SIDE CONTENT */}
            <div className="flex flex-col gap-5 px-10">
                <h2 className="text-3xl font-bold">{title}</h2>
                <div className="flex text-yellow-500 text-xl">
                    {Array.from({ length: 5 }, (_, i) =>
                        i < Math.floor(rating)
                            ? <AiFillStar />
                            : <AiOutlineStar />
                    )} <span className="text-accent ml-1 text-sm">{rating} ({reviews} reviews)</span>
                </div>
                <div className='flex items-center'>
                    <MdOutlineCurrencyRupee /> {price.toFixed(2)}
                </div>
                <p className="btn w-20">{quantity}</p>
                <AddToCart></AddToCart>
                <p className="mt-10">
                    Amrutam's Kuntal Care Do-It-Yourself Hair Spa is an ayurvedic marvel filled to the brim with revitalizing herbs and essential oils like Eucalyptus oil, Triphala, Balchhad and Bhringraj.
                    These Ayurvedic ingredients when fused together make a potent dollop that nourishes dry and frizzy hair making it soft and bouncy!
                    This spa treatment revitalizes the roots, promotes growth, provides shine, coats hair with a moisturizing layer and is the best stress reliever!
                    It's time to bring spa home and unwind.
                </p>
                <div>
                    <h2 className="text-2xl font-semibold">Product highlights</h2>
                    <div className="flex flex-col md:flex-row gap-2 my-5">
                        <p className="w-full mx-auto rounded-lg p-5 md:p-10 bg-[#FFF7E2]">Helps with Dr. Frizzy Hair</p>
                        <p className="w-full mx-auto rounded-lg p-5 md:p-10 bg-[#FFF7E2]">Relaxes the scalp, improves hair health</p>
                        <p className="w-full mx-auto rounded-lg p-5 md:p-10 bg-[#FFF7E2]">Makes the hair smooth and shiny</p>
                        <p className="w-full mx-auto rounded-lg p-5 md:p-10 bg-[#FFF7E2]">Reduces hairfall, repairs damaged hair</p>
                    </div>
                </div>
                <KeyIngredients></KeyIngredients>
                <h2 className="text-2xl font-semibold">How to use</h2>
                <p className="w-full bg-[#FFF7E2] p-5 rounded-lg">
                    Mix one or tow tablespoons of Herbal Child Care Malt with milk or 100-200ml warm water and then consume twice a day or consult our Ayurvedic Expert to find the right Ayurvedic recipe for you.
                </p>
                <h2 className="text-2xl font-semibold">General instructions</h2>
                <p className="w-full bg-[#FFF7E2] p-5 rounded-lg">
                    Store in a cool and dry palce away from direct sunlight. Not advisable for diabetic patients
                </p>
                <CommonlyAskedQuestions></CommonlyAskedQuestions>
                <h2 className="text-2xl font-semibold">Trust The Voice</h2>
                <img className="w-full" src="/assets/Picture19.png" alt="" />
            </div>
        </div>
    );
};

export default ProductDetails;