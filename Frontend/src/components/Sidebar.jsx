import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  AcademicCapIcon, 
  UserGroupIcon, 
  InformationCircleIcon,
  ChatBubbleLeftRightIcon,
  ClipboardDocumentListIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

const Sidebar = ({ username, onLogout }) => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'AI Roadmap', href: '/roadmap', icon: AcademicCapIcon },
    { name: 'Task Manager', href: '/tasks', icon: ClipboardDocumentListIcon },
    { name: 'Study Planner', href: '/study-planner', icon: ClockIcon },
    { name: 'About Us', href: '/about', icon: InformationCircleIcon },
    { name: 'Contact Us', href: '/contact', icon: ChatBubbleLeftRightIcon },
  ];

  return (
    <div className="flex flex-col h-screen w-64 bg-gray-900 text-white">
      <div className="p-4">
        <Link to="/" className="block">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-pointer">
            LearnFlow
          </h1>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-2 py-4">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ease-in-out
                ${isActive 
                  ? 'bg-gray-800 text-white' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800 space-y-4">
        <div className="flex items-center">
          <UserGroupIcon className="h-6 w-6 text-gray-400" />
          <span className="ml-2 text-sm text-gray-300">Welcome, {username || 'Student'}</span>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center px-4 py-2 text-sm font-medium rounded-lg text-red-400 hover:bg-red-500/10 transition-colors duration-150 ease-in-out"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;