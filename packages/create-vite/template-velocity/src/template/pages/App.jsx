import { useState } from 'react'
import reactLogo from '../../assets/react.svg'
import viteLogo from '/vite.svg'
export default function Entry() {
  const [count, setCount] = useState(0)

  return (
      <main className="pt-16 pb-16"> {/* Added padding to account for fixed navbar */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Logo Section */}
          <div className="flex justify-center items-center gap-8 mb-12">
            <a href="https://vite.dev" target="_blank" rel="noopener noreferrer" className="group">
              <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img src={viteLogo} className="logo w-16 h-16" alt="Vite logo" />
              </div>
            </a>
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="group">
              <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img src={reactLogo} className="logo react w-16 h-16 animate-spin-slow" alt="React logo" />
              </div>
            </a>
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Vite + React + <span className="text-blue-600">Tailwind</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A modern development stack with beautiful, responsive components built using Tailwind CSS.
            </p>
          </div>

          {/* Card Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
            <div className="text-center">
              <button 
                onClick={() => setCount((count) => count + 1)}
                className="bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-800 active:scale-95 transition-all duration-200 shadow-md hover:shadow-lg mb-6"
              >
                Count is: <span className="text-blue-400">{count}</span>
              </button>
              
              <p className="text-gray-700 mb-4">
                Edit <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono">src/Entry.jsx</code> and save to test HMR
              </p>
              
              <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Hot Module Replacement enabled</span>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fast Development</h3>
              <p className="text-gray-600 text-sm">Lightning fast builds with Vite and instant HMR.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Modern Components</h3>
              <p className="text-gray-600 text-sm">Pre-built responsive components with Tailwind CSS.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fully Responsive</h3>
              <p className="text-gray-600 text-sm">Works perfectly on all devices and screen sizes.</p>
            </div>
          </div>

          {/* Documentation Link */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              Click on the Vite and React logos to learn more
            </p>
            <div className="flex justify-center gap-4">
              <a 
                href="https://vite.dev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200 text-sm"
              >
                <img src={viteLogo} className="w-4 h-4" alt="Vite" />
                Vite Docs
              </a>
              <a 
                href="https://react.dev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
              >
                <img src={reactLogo} className="w-4 h-4" alt="React" />
                React Docs
              </a>
            </div>
          </div>
        </div>
      </main>)}