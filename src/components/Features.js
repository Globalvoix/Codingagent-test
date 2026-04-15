import React from 'react';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Experience blazing-fast performance with our optimized infrastructure and intuitive UI.'
  },
  {
    icon: '🔒',
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance with GDPR, SOC 2, and ISO 27001 standards.'
  },
  {
    icon: '🤝',
    title: 'Team Collaboration',
    description: 'Real-time collaboration features that keep your team connected and productive.'
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Comprehensive insights and reporting to track progress and measure success.'
  },
  {
    icon: '🔧',
    title: 'Easy Integration',
    description: 'Connect with 100+ popular tools and services seamlessly.'
  },
  {
    icon: '🌍',
    title: '24/7 Support',
    description: 'Dedicated support team available round the clock to help you succeed.'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to succeed, all in one platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 border border-gray-200 rounded-lg hover:shadow-lg hover:border-blue-300 transition transform hover:scale-105"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
