import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BeakerIcon, LightBulbIcon, RocketLaunchIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Landing = () => {
  const features = [
    {
      icon: BeakerIcon,
      title: "AI-Powered Learning",
      description: "Personalized learning paths crafted by advanced AI algorithms"
    },
    {
      icon: LightBulbIcon,
      title: "Interactive Content",
      description: "Engage with dynamic, hands-on learning materials"
    },
    {
      icon: RocketLaunchIcon,
      title: "Fast-Track Progress",
      description: "Accelerate your learning with optimized study paths"
    },
    {
      icon: UserGroupIcon,
      title: "Community Driven",
      description: "Learn together with a global community of students"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 animate-pulse" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-shimmer" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-6">
              LearnFlow
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Embark on your AI learning journey with personalized roadmaps and interactive content
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/signup"
                className="px-8 py-3 text-lg font-medium rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 text-lg font-medium rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-800 hover:border-gray-500 transition-all duration-200"
              >
                Sign In
              </Link>
            </div>
          </motion.div>

          {/* Features Section */}
          <div className="mt-32">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="p-6 rounded-xl bg-gray-800/50 border border-gray-700 backdrop-blur-sm hover:bg-gray-800/80 transition-all duration-300"
                >
                  <feature.icon className="h-12 w-12 text-blue-400 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { number: "10K+", label: "Active Learners" },
              { number: "500+", label: "AI Courses" },
              { number: "95%", label: "Success Rate" }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Landing;