"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const cartCount = items ? items.reduce((acc: number, item: any) => acc + item.quantity, 0) : 0;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-green-600">Fresh</span>
              <span className="text-2xl font-bold text-orange-500">Basket</span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden sm:flex flex-1 justify-center px-8">
            <div className="relative w-full max-w-lg">
              <input
                type="text"
                placeholder="Search for vegetables..."
                className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-green-500"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center space-x-6">
            <Link href="/login" className="text-gray-600 hover:text-green-600 flex items-center gap-1">
              <User size={20} />
              <span>Login</span>
            </Link>
            <Link href="/cart" className="text-gray-600 hover:text-green-600 relative">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-green-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-white border-t border-gray-100 pb-4">
          <div className="px-4 py-2">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-gray-100 border-none rounded-full py-2 pl-10 pr-4"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
          <div className="px-4 py-2 space-y-2">
            <Link href="/login" className="block py-2 text-gray-600">Login</Link>
            <Link href="/cart" className="block py-2 text-gray-600">Cart ({cartCount})</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
