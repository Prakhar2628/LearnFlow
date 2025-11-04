import React from 'react';
import { motion } from 'framer-motion';

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-800 rounded-xl p-8 shadow-xl"
        >
          <h1 className="text-4xl font-bold text-white mb-6">About LearnFlow</h1>
          <div className="space-y-6 text-gray-300">
            <p>
              LearnFlow is a cutting-edge learning platform designed to make education accessible, 
              engaging, and effective. Our platform combines modern technology with proven learning 
              methodologies to create an optimal learning experience.
            </p>
            <div className="bg-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-indigo-400 mb-4">Our Mission</h2>
              <p>
                To empower students worldwide with accessible, high-quality education in artificial 
                intelligence and technology, creating the next generation of innovators and problem solvers.
              </p>
            </div>
            <div className="bg-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-indigo-400 mb-4">Why Choose LearnFlow?</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Personalized learning paths</li>
                <li>Industry-relevant curriculum</li>
                <li>Interactive learning experience</li>
                <li>Expert-curated content</li>
                <li>Supportive learning community</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;