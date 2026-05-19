"use client";

import React from 'react';
import { useCartStore } from '@/store/useCartStore';
import { Plus, Minus, ShoppingBasket } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    unit: string;
    image: string;
    description: string;
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { items, addItem, updateQuantity } = useCartStore();
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    addItem(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48 w-full">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-semibold text-green-700">
          Fresh
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 truncate">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{product.description.substring(0, 40)}...</p>

        <div className="flex items-center justify-between mt-4">
          <div>
            <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
            <span className="text-sm text-gray-500 ml-1">/ {product.unit}</span>
          </div>

          {quantity > 0 ? (
            <div className="flex items-center bg-green-50 border border-green-200 rounded-lg">
              <button
                onClick={() => updateQuantity(product.id, quantity - 1)}
                className="p-1 hover:bg-green-100 text-green-700 transition-colors"
              >
                <Minus size={18} />
              </button>
              <span className="px-3 font-semibold text-green-800">{quantity}</span>
              <button
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="p-1 hover:bg-green-100 text-green-700 transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <ShoppingBasket size={18} />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
