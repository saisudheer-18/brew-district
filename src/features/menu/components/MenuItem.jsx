
import React from 'react';

const MenuItem = ({ name, description, price, image }) => {
  return (
    <div className="flex items-center p-4 border-b border-gray-200">
      <img src={image} alt={name} className="w-24 h-24 object-cover rounded-md mr-4" />
      <div className="flex-grow">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
      <div className="text-lg font-semibold">{price}</div>
    </div>
  );
};

export default MenuItem;
