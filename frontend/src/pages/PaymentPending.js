import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const PaymentPending = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-[#121214] border border-white/10 rounded-2xl p-8 text-center"
      >
        <div className="text-6xl mb-6">✅</div>
        <h2 className="text-3xl font-medium mb-4">Registration Almost Complete!</h2>
        <p className="text-[#A1A1A6] mb-8">
          Your details have been saved successfully. The payment gateway integration is coming soon.
        </p>

        <div className="bg-[#0A0A0B] p-6 rounded-xl border border-white/10 mb-8">
          <h3 className="text-xl font-medium mb-4">Payment Details</h3>
          <div className="flex justify-between items-center py-3 border-b border-white/10">
            <span className="text-[#A1A1A6]">Lifetime Subscription</span>
            <span className="text-xl font-medium">₹150</span>
          </div>
          {user?.referral_discount && (
            <div className="flex justify-between items-center py-3 border-b border-white/10 text-[#32D74B]">
              <span>Referral Discount</span>
              <span>-₹25</span>
            </div>
          )}
          <div className="flex justify-between items-center py-3">
            <span className="font-medium">Total Amount Due</span>
            <span className="text-2xl font-medium text-[#FF3B30]">
              ₹{user?.referral_discount ? '125' : '150'}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[#A1A1A6] text-sm">
            Once payment is processed, you'll have full access to all features including the ability to modify your details
            anytime.
          </p>

          <Link
            to="/dashboard"
            data-testid="go-to-dashboard-button"
            className="inline-block px-8 py-3 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full font-medium transition-all"
          >
            Go to Dashboard
          </Link>
        </div>

        {user?.referral_code && (
          <div className="mt-8 bg-[#0A0A0B] p-6 rounded-xl border border-white/10">
            <p className="text-[#A1A1A6] text-sm mb-2">Your Referral Code</p>
            <p className="text-2xl font-medium text-[#FF3B30]">{user.referral_code}</p>
            <p className="text-[#A1A1A6] text-sm mt-3">
              Share this code with friends and earn ₹50 for every successful referral!
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default PaymentPending;