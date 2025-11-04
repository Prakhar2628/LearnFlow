import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { courseData, findBestMatch } from '../data/courseData';

const AIRoadmap = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState(null);
  const [error, setError] = useState('');

  const generateRoadmap = async (userPrompt) => {
    setLoading(true);
    setError('');
    
    // Simulate loading for 7 seconds
    await new Promise(resolve => setTimeout(resolve, 7000));
    
    try {
      const matchedCourse = findBestMatch(userPrompt, courseData);
      
      if (matchedCourse) {
        setRoadmap(matchedCourse);
        setError('');
      } else {
        setError('Could not find a matching course. Try using keywords like "python", "web", "data science", etc.');
        setRoadmap(null);
      }
    } catch (err) {
      setError('An error occurred while generating the roadmap. Please try again.');
      setRoadmap(null);
    }
    
    setLoading(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (prompt.trim()) {
      generateRoadmap(prompt);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">AI Learning Roadmap Generator</h1>
          <p className="text-gray-400 text-lg">Enter your learning goals and get a personalized roadmap</p>
        </div>

        {/* Prompt Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'I want to learn Python' or 'Show me Data Structures roadmap'"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-200 placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="w-full px-6 py-3 text-white bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition-all duration-200 font-medium"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Your Personalized Roadmap...
                </div>
              ) : 'Generate Roadmap'}
            </button>
          </form>
          
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-200"
            >
              {error}
            </motion.div>
          )}
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {roadmap && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Course Overview */}
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-2">{roadmap.title}</h2>
                <p className="text-gray-300 mb-4">{roadmap.description}</p>
                <div className="flex items-center gap-4">
                  <span className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full">
                    {roadmap.category}
                  </span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full">
                    Duration: {roadmap.duration}
                  </span>
                </div>
              </div>

              {/* Sections */}
              {roadmap.sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-800 rounded-xl p-6 border border-gray-700"
                >
                  <h3 className="text-2xl font-semibold text-blue-400 mb-4">
                    {section.title}
                  </h3>
                  
                  {/* Topics */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                    {section.topics.map((topic) => (
                      <div
                        key={topic}
                        className="bg-gray-700/50 rounded-lg px-4 py-3 text-gray-200 flex items-center"
                      >
                        <svg className="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {topic}
                      </div>
                    ))}
                  </div>

                  {/* Resources */}
                  <div className="space-y-4">
                    {/* Video Resources */}
                    <div>
                      <h4 className="text-lg font-medium text-gray-200 mb-3">📺 Recommended Videos</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {section.resources.videos.map((video) => (
                          <a
                            key={video.url}
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-700/30 hover:bg-gray-700/50 rounded-lg p-3 transition-colors duration-200 flex items-center"
                          >
                            <svg className="w-6 h-6 text-red-500 mr-2" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                            </svg>
                            <span className="text-gray-200 hover:text-white transition-colors duration-200">{video.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Web References */}
                    <div>
                      <h4 className="text-lg font-medium text-gray-200 mb-3">🌐 Online References</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {section.resources.references.map((ref) => (
                          <a
                            key={ref.url}
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-700/30 hover:bg-gray-700/50 rounded-lg p-3 transition-colors duration-200 flex items-center"
                          >
                            <svg className="w-6 h-6 text-blue-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            <span className="text-gray-200 hover:text-white transition-colors duration-200">{ref.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIRoadmap;