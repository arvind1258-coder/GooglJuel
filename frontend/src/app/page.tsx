"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/ui/ProductCard";
import { productService } from "@/services/api";
import { Toaster } from "react-hot-toast";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getProducts();
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="bottom-center" />

      {/* Hero Section */}
      <div className="bg-green-600 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fresh Vegetables, Delivered to Your Doorstep</h1>
          <p className="text-lg md:text-xl opacity-90">Farm-fresh produce at best prices in India.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Our Vegetables</h2>
          <div className="flex gap-2">
            <button className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">All</button>
            <button className="bg-white text-gray-600 px-4 py-1 rounded-full text-sm font-medium border border-gray-200">Root</button>
            <button className="bg-white text-gray-600 px-4 py-1 rounded-full text-sm font-medium border border-gray-200">Leafy</button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      {/* Sticky Cart Mobile Info */}
      <div className="fixed bottom-4 right-4 sm:hidden">
        {/* Logic for sticky cart handled in Navbar count, but can add floating button here */}
      </div>
    </main>
  );
}
