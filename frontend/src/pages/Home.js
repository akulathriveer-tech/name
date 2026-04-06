import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleRegisterClick = () => {
    if (user && user._id) {
      if (user.is_registered) {
        navigate('/dashboard');
      } else {
        navigate('/register-details');
      }
    } else {
      navigate('/register');
    }
  };

  const handleSearchClick = () => {
    if (user && user._id) {
      navigate('/search');
    } else {
      navigate('/login?redirect=/search');
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <div
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1647108188039-4d5048f19a58?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwyfHxkYXJrJTIwZWxlZ2FudCUyMGxpcXVpZCUyMGdsYXNzJTIwYmFja2dyb3VuZCUyME9SJTIwcHJlbWl1bSUyMGFic3RyYWN0JTIwYmxhY2slMjAzZHxlbnwwfHx8fDE3NzU0NDk0NDN8MA&ixlib=rb-4.1.0&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl tracking-tighter leading-none font-medium mb-6">
              Blood Group Emergency
              <br />
              <span className="text-[#FF3B30]">Access Platform</span>
            </h1>
            <p className="text-lg text-[#A1A1A6] max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              Register your blood group and vehicle details to help others in emergencies.
              Search by vehicle number to find blood group information when it matters most.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRegisterClick}
                data-testid="register-cta-button"
                className="px-8 py-4 bg-[#FF3B30] hover:bg-[#E3242B] rounded-full text-lg font-medium transition-all shadow-lg shadow-[#FF3B30]/40"
              >
                Register / Consumer
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearchClick}
                data-testid="search-cta-button"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-full text-lg font-medium transition-all border border-white/20"
              >
                Search Blood Group
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <div className="bg-[#121214] border border-white/10 rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="text-4xl mb-4">🩸</div>
              <h3 className="text-xl font-medium mb-3">Quick Registration</h3>
              <p className="text-[#A1A1A6] text-sm">
                Register your blood group and vehicle details in minutes. Lifetime subscription for just ₹150.
              </p>
            </div>

            <div className="bg-[#121214] border border-white/10 rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="text-4xl mb-4">🚗</div>
              <h3 className="text-xl font-medium mb-3">Vehicle Search</h3>
              <p className="text-[#A1A1A6] text-sm">
                Search by vehicle number to instantly find blood group information in emergency situations.
              </p>
            </div>

            <div className="bg-[#121214] border border-white/10 rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-xl font-medium mb-3">Referral Rewards</h3>
              <p className="text-[#A1A1A6] text-sm">
                Earn ₹50 cashback for every referral. Get ₹25 discount when you use a referral code.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;