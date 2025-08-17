import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3005/products')
      .then(res => {
        const foundProduct = res.data.find(p => p.id === parseInt(id));
        if (!foundProduct) throw new Error('Mahsulot topilmadi');
        setProduct(foundProduct);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center p-4">Yuklanmoqda...</div>;
  if (error) return <div className="text-center p-4 text-red-500">{error}</div>;

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">{product.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <img
          src={product.img?.[0] || 'http://localhost:3005/products'}
          className="w-[70%] object-cover rounded-lg"
          alt={product.name || 'Mahsulot rasmi'}
        />
        <div>
          <p className="text-lg font-semibold">Narxi: ${product.price}</p>
          {product.oldPrice && (
            <p className="text-sm text-gray-500 line-through">
              Oldingi narx: ${product.oldPrice}
            </p>
          )}
          {product.off && (
            <p className="text-sm text-green-500">Chegirma: {product.off}%</p>
          )}
          <p className="mt-2">Tavsif: {product.description || 'Mavjud emas'}</p>
          <p className="mt-2">Reyting: {product.stars || product.yulduz || 0} ⭐️</p>
          <p className="mt-2">Rang: {product.color?.join(', ') || 'Mavjud emas'}</p>
        </div>
      </div>
    </div>
  );
};

export default Product;
