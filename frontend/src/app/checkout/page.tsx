"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useCartStore } from '@/store/useCartStore';
import { orderService } from '@/services/api';
import { useRouter } from 'next/navigation';
import { MapPin, Clock, CreditCard, ChevronRight } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const CheckoutPage = () => {
  const { items, getTotalAmount, clearCart } = useCartStore();
  const router = useRouter();

  const [address, setAddress] = useState({
    street: '',
    city: '',
    pincode: '',
    landmark: ''
  });

  const [selectedSlot, setSelectedSlot] = useState('');
  const [loading, setLoading] = useState(false);

  const subtotal = getTotalAmount();
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const total = subtotal + deliveryFee;

  const timeSlots = [
    '09:00 AM - 12:00 PM',
    '12:00 PM - 03:00 PM',
    '03:00 PM - 06:00 PM',
    '06:00 PM - 09:00 PM'
  ];

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
    }
  }, [items, router]);

  const handlePlaceOrder = async () => {
    if (!address.street || !address.pincode) {
      return toast.error('Please enter delivery address');
    }
    if (!selectedSlot) {
      return toast.error('Please select a delivery slot');
    }

    setLoading(true);
    try {
      // Mock Razorpay Payment
      toast.loading('Processing Payment...', { id: 'payment' });

      setTimeout(async () => {
        try {
          const orderData = {
            items,
            totalAmount: total,
            deliveryAddress: address,
            deliverySlot: selectedSlot
          };

          await orderService.createOrder(orderData);
          toast.success('Payment Successful! Order Placed.', { id: 'payment' });
          clearCart();
          router.push('/orders/success');
        } catch (err) {
          toast.error('Failed to save order', { id: 'payment' });
        } finally {
          setLoading(false);
        }
      }, 2000);

    } catch (err) {
      toast.error('Payment failed');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-center" />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* Delivery Address */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <MapPin size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Delivery Address</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Flat / House No. / Street"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  value={address.street}
                  onChange={(e) => setAddress({...address, street: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Landmark (Optional)"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  value={address.landmark}
                  onChange={(e) => setAddress({...address, landmark: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="City"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  value={address.city}
                  onChange={(e) => setAddress({...address, city: e.target.value})}
                />
                <input
                  type="text"
                  placeholder="Pincode"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                  value={address.pincode}
                  onChange={(e) => setAddress({...address, pincode: e.target.value})}
                />
              </div>
            </div>

            {/* Delivery Slots */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                  <Clock size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Choose Delivery Slot</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedSlot === slot
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <p className="font-bold">{slot}</p>
                    <p className="text-xs mt-1">Available today</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                  <CreditCard size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Payment Method</h2>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-green-600 bg-green-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-100">
                      <span className="text-blue-600 font-bold">UPI</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Razorpay UPI</p>
                      <p className="text-xs text-gray-500">Google Pay, PhonePe, Paytm, BHIM</p>
                    </div>
                  </div>
                  <div className="h-5 w-5 rounded-full border-4 border-green-600"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="max-h-60 overflow-y-auto mb-6 space-y-3 pr-2 custom-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x {item.quantity}</span>
                    <span className="font-medium text-gray-800">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-t border-gray-100 pt-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span className={deliveryFee === 0 ? 'text-green-600' : ''}>
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-dashed border-gray-200">
                  <span>To Pay</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <button
                disabled={loading}
                onClick={handlePlaceOrder}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-200 disabled:opacity-50"
              >
                {loading ? 'Processing...' : `Pay ₹${total}`}
                {!loading && <ChevronRight size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
