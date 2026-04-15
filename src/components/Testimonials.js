import React from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechStartup Inc',
    image: '👩‍💼',
    text: 'Productivity has transformed how our team works. We\'ve increased efficiency by 40% in just three months.'
  },
  {
    name: 'Michael Chen',
    role: 'Project Manager at Global Corp',
    image: '👨‍💻',
    text: 'The best investment we\'ve made. Our team loves the intuitive interface and powerful features.'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Head of Operations at FastGrow',
    image: '👩‍🔬',
    text: 'Outstanding support team and incredible value. Highly recommend to any growing organization.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Loved by Teams Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join thousands of successful teams using Productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-lg border border-gray-200 hover:shadow-lg transition"
            >
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center">
                <div className="text-4xl mr-4">{testimonial.image}</div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
