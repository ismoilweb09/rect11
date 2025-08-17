import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const stars = product.stars || product.yulduz || 0;
  const discount = product.off;
  const mainImage = product.img?.[0] || 'http://localhost:3005/products';

  return (
    <Link
      to={`/product/${product.id}`}
      className="card flex flex-col justify-center w-[350px] items-center cursor-pointer relative bg-white shadow-md hover:shadow-xl transition-all"
    >
      <figure className="p-1 flex justify-center">
        <img
          src={mainImage}
          alt={product.name || 'Product image'}
          className="rounded-xl  object-cover w-[50%] " 
        />
      </figure>
      <div className="card-body p-4">
        <div className="flex items-center text-yellow-500 text-sm">
          <Star size={16} className="fill-yellow-500" />
          <span className="ml-1">{stars}</span>
        </div>
        <p className="text-sm line-clamp-2 relative">
          {product.name}
          {discount && (
            <div className="badge badge-warning absolute top-1 right-2 text-white">
              {discount}% OFF
            </div>
          )}
        </p>
        <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
        <div className="flex items-center space-x-2 mt-2">
          <span className="text-lg font-bold text-primary">${product.price}</span>
          {product.oldPrice && (
            <span className="line-through text-sm text-gray-400">
              ${product.oldPrice}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
