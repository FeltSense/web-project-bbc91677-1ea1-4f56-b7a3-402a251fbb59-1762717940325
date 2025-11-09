'use client';

import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Buyer Service',
      description: 'Perfect for first-time and experienced home buyers',
      features: [
        'Personalized property search',
        'Market analysis & insights',
        'Negotiation support',
        'Closing coordination',
        'Post-purchase assistance',
        'Access to exclusive listings',
      ],
      popular: false,
    },
    {
      name: 'Premium Package',
      description: 'Comprehensive service for buyers and sellers',
      features: [
        'Everything in Buyer Service',
        'Professional photography',
        'Virtual tours & staging',
        'Marketing campaign',
        'Legal documentation support',
        'Investment consulting',
        'Priority scheduling',
        'Dedicated account manager',
      ],
      popular: true,
    },
    {
      name: 'Investor Program',
      description: 'Tailored for real estate investors',
      features: [
        'Portfolio management',
        'ROI analysis & projections',
        'Property management services',
        'Tax strategy consultation',
        'Market trend reports',
        'Exclusive investment opportunities',
        '24/7 support',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Service Packages
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-blue-900 mb-6">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Choose the service package that best fits your real estate needs. All packages include our commitment to excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-2 ${
                plan.popular ? 'ring-4 ring-amber-600 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-600 to-amber-500 text-white px-6 py-2 text-sm font-bold flex items-center space-x-1">
                  <Star size={16} className="fill-current" />
                  <span>MOST POPULAR</span>
                </div>
              )}
              
              <div className="p-8">
                <h3 className="font-serif text-3xl font-bold text-blue-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-8">{plan.description}</p>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="text-amber-600 mr-3 flex-shrink-0 mt-1" size={20} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation CTA */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl p-12 text-center shadow-2xl">
          <h3 className="font-serif text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Schedule a complimentary consultation to discuss your real estate goals. Our expert team is ready to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://buy.stripe.com/test_5kQ7sN0IX2Pqalc8WP0VO00"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Book Consultation - $40</span>
            </a>
            <a
              href="#contact"
              className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300"
            >
              Contact Us First
            </a>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-blue-100">
            <div className="flex items-center space-x-2">
              <Check size={20} />
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check size={20} />
              <span>Satisfaction Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}