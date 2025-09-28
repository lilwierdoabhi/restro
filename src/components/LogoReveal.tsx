import React from 'react';
import { motion } from 'motion/react';

export function LogoReveal() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center"
      >
        {/* Logo Icon */}
        <motion.div
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          className="mb-4"
        >
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-2xl">🍽️</span>
          </div>
        </motion.div>

        {/* Restaurant Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="text-4xl font-bold text-gray-800 mb-2"
        >
          Tastevine
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
          className="text-lg text-gray-600"
        >
          Exceptional Dining Experience
        </motion.p>

        {/* Loading Animation */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, delay: 2, ease: "easeInOut" }}
          className="mt-8 h-1 bg-gradient-to-r from-orange-400 to-red-500 rounded-full max-w-xs mx-auto"
        />
      </motion.div>
    </div>
  );
}