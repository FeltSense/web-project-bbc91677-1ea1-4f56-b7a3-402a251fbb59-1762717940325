'use client';

import { Home, Key, TrendingUp, Shield, Users, Award } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Property Sales',
      description: 'Expert guidance through every step of buying or selling your property, ensuring maximum value and smooth transactions.',
    },
    {
      icon: Key,
      title: 'Property Management',
      description: 'Comprehensive management services for your investment properties, from tenant screening to maintenance coordination.',
    },
    {
      icon: TrendingUp,
      title: 'Investment Consulting',
      description: 'Strategic advice on real estate investments, market analysis, and portfolio optimization for maximum returns.',
    },
    {
      icon: Shield,
      title: 'Legal Assistance',
      description: 'Full legal support for property transactions, contracts, and documentation to protect your interests.',
    },
    {
      icon: Users,
      title: 'Relocation Services',
      description: 'Seamless relocation support including area tours, school information, and community integration assistance.',
    },
    {
      icon: Award,
      title: 'Luxury Properties',
      description: 'Exclusive access to premium properties and personalized service for discerning clients seeking exceptional homes.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-blue-900 mb-6">
            Comprehensive Real Estate Solutions
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            From first-time buyers to seasoned investors, we provide tailored services to meet your unique real estate needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-900 to-blue-700 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-blue-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}