import React, { useState } from "react";

const Card = ({ image, price, id, title, description }) => {
  const [qty, setQty] = useState(1); // better to start from 1
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full sm:w-80 lg:w-96 rounded overflow-hidden shadow-lg bg-white m-3 p-3 transform transition duration-300 hover:scale-110 hover:bg-transparent">
      {/* Image */}
      <img
        className="w-full h-40 sm:h-48 lg:h-56 object-fill"
        src={image}
        alt="Card image"
      />

      <div className="p-4">
        {/* Title with Read More / Read Less */}
        <h5 className="text-lg sm:text-xl font-bold mb-2">
          {isExpanded
            ? title
            : title.length > 50
            ? title.slice(0, 50) + "..."
            : title}

          {title.length > 50 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="ml-2 text-blue-500 hover:underline text-sm"
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </h5>

        {/* Short description */}
        <p className="text-gray-700 text-sm sm:text-base mb-4">
          {description.slice(0, 100)}
        </p>

        {/* Price */}
        <span className="block text-base sm:text-lg lg:text-xl font-semibold w-fit bg-amber-100 text-center px-3 py-1 rounded-xl mb-3">
          Rs.{price}
        </span>

        {/* Quantity Selector */}
        <div className="flex items-center justify-center space-x-4 mb-4 mt-2">
          <button
            onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-lg sm:text-xl"
          >
            –
          </button>

          <span className="text-lg sm:text-xl font-semibold w-10 sm:w-12 text-center">
            {qty}
          </span>

          <button
            onClick={() => setQty(qty + 1)}
            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 text-lg sm:text-xl"
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <div className="flex justify-center">
          <button className="inline-block w-full sm:w-auto bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-700 transition">
            AddCart ({qty})
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
