import { useState } from "react";

const AddToCart = () => {
    const [quantity, setQuantity] = useState(1);

    const increment = () => setQuantity((q) => Math.min(q + 1, 99));
    const decrement = () => setQuantity((q) => Math.max(q - 1, 1));

    return (
        <div className="flex items-center gap-4 w-full">
            <div className="w-1/2 join">
                <button
                    className="join-item btn btn-lg text-lg border-0 bg-[FFF7E2]"
                    onClick={decrement}
                >
                    -
                </button>
                <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="join-item input text-lg border-0 text-center bg-[FFF7E2]"
                />
                <button
                    className="join-item btn btn-lg text-lg border-0 bg-[FFF7E2]"
                    onClick={increment}
                >
                    +
                </button>
            </div>
            <button className="w-1/2 btn btn-lg bg-[#3A643B] text-white">Add to cart</button>
        </div>
    );
}

export default AddToCart;