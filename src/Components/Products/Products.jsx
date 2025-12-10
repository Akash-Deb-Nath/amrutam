import React, { useRef } from "react";
import ProductCard from "../ProductCard/ProductCard";

const Products = ({ productPromise }) => {
    const products = React.use(productPromise);
    const carouselRef = useRef();

    const scrollNext = () => {
        carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    };

    const scrollPrev = () => {
        carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    };

    return (
        <div className="flex justify-center items-center relative px-5 md:px-20">
            <button
                onClick={scrollPrev}
                className="btn btn-circle btn-lg absolute left-2 top-[35%] -translate-y-1/2 z-10"
            >
                ❮
            </button>

            <div
                ref={carouselRef}
                className="flex overflow-x-auto scroll-smooth scrollbar-hide gap-5 py-5 snap-x snap-mandatory w-[80%]"
            >
                {products.map((product) => (
                    <div
                        key={product.id}
                        className="snap-start shrink-0 w-[18rem] md:w-[20rem] lg:w-[22rem]"
                    >
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>

            <button
                onClick={scrollNext}
                className="btn btn-circle btn-lg absolute right-2 top-[35%] -translate-y-1/2 z-10"
            >
                ❯
            </button>
        </div>
    );
};

export default Products;