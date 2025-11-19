import React from 'react';
import { Code, Palette, Smartphone, Database, Cloud, Settings } from 'lucide-react';

const Page2 = () => {
  const features = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Clean Code",
      description: "Well-structured, maintainable code following industry best practices."
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Beautiful UI",
      description: "Modern, responsive designs that work perfectly on all devices."
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Mobile First",
      description: "Optimized for mobile devices with seamless touch interactions."
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Data Management",
      description: "Efficient data handling with robust database integration."
    },
    {
      icon: <Cloud className="w-6 h-6" />,
      title: "Cloud Ready",
      description: "Deploy effortlessly to any cloud platform with built-in scalability."
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Easy Configuration",
      description: "Simple setup and configuration with comprehensive documentation."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover all the features that make our platform stand out from the competition.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform duration-200">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Join thousands of satisfied users who have transformed their workflow with our platform.
          </p>
          <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
            Start Free Trial
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page2;