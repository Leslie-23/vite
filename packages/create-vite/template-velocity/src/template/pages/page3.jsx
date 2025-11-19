import React from 'react';
import { Users, Target, Award, Globe } from 'lucide-react';

const Page3 = () => {
  const team = [
    { name: "Alex Johnson", role: "Founder & CEO", bio: "Visionary leader with 10+ years in tech." },
    { name: "Sarah Chen", role: "Lead Developer", bio: "Full-stack expert passionate about clean code." },
    { name: "Mike Rodriguez", role: "Design Director", bio: "Creating beautiful, user-centric designs." },
    { name: "Emily Davis", role: "Product Manager", bio: "Bridging business needs with technical solutions." }
  ];

  const values = [
    { icon: <Target className="w-6 h-6" />, title: "Innovation", description: "Constantly pushing boundaries and exploring new technologies." },
    { icon: <Users className="w-6 h-6" />, title: "Collaboration", description: "Working together to achieve extraordinary results." },
    { icon: <Award className="w-6 h-6" />, title: "Excellence", description: "Committed to delivering the highest quality in everything we do." },
    { icon: <Globe className="w-6 h-6" />, title: "Impact", description: "Creating solutions that make a positive difference in the world." }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Our Company
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're a passionate team dedicated to building innovative solutions that solve real-world problems.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16 border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 text-lg mb-4">
                To empower businesses and individuals with cutting-edge technology that simplifies complex tasks, 
                enhances productivity, and drives meaningful progress.
              </p>
              <p className="text-gray-600 text-lg">
                Founded in 2020, we've grown from a small startup to a trusted partner for companies worldwide, 
                delivering exceptional value through our innovative products and services.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-lg">Countries Served</div>
              <div className="border-t border-white/30 my-4"></div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-lg">Happy Customers</div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-600">
                  <Users className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page3;