"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';

const SuccessPage = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col items-center">
        <div className="bg-white p-10 rounded-3xl shadow-sm text-center max-w-lg w-full border border-gray-100">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <CheckCircle size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-500 mb-10">
            Your fresh vegetables are being packed and will be delivered during your selected time slot.
          </p>

          <div className="space-y-4">
            <Link
              href="/orders"
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold transition-colors"
            >
              <ShoppingBag size={20} />
              View My Orders
            </Link>
            <Link
              href="/"
              className="w-full flex items-center justify-center gap-2 text-green-600 font-bold py-2 hover:underline"
            >
              Continue Shopping
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default SuccessPage;
