import React from "react";
import { Link } from "react-router-dom";

const KeyIngredients = () => {
    const ingredients = [
        {
            name: "Shatavari",
            description: "Naturally enhances brain and relieves pain",
            image: "/assets/Picture17.png",
        },
        {
            name: "Shatavari",
            description: "Naturally enhances brain and relieves pain",
            image: "/assets/Picture17.png",
        },
        {
            name: "Shatavari",
            description: "Naturally enhances brain and relieves pain",
            image: "/assets/Picture17.png",
        },
        {
            name: "Shatavari",
            description: "Naturally enhances brain and relieves pain",
            image: "/assets/Picture17.png",
        }
    ];

    return (
        <section className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Key Ingredients</h2>
                <Link to="/allIngredients" className="link link-success text-sm">
                    View All Ingredients
                </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {ingredients.map((item, idx) => (
                    <div
                        key={idx}
                        className="card bg-base-100 shadow-sm hover:shadow-md transition"
                    >
                        <figure className="px-4 pt-4">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 object-contain"
                            />
                        </figure>
                        <div className="p-5 flex gap-5 items-center text-center">
                            <div>
                                <h3 className="card-title text-sm">{item.name}</h3>
                                <p className="text-xs">{item.description}</p>
                            </div>
                            <div className="card-actions">
                                <Link to={`${item.name}`} className="btn btn-xs btn-outline btn-success border-0">
                                    →
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default KeyIngredients;