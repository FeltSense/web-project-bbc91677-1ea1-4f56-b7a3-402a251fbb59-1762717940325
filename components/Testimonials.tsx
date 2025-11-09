'use client';

import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      content: 'Working with Prestige Estates was an absolute pleasure. They found us our dream home in just three weeks and handled every detail with professionalism and care.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Real Estate Investor',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      content: 'Their investment consulting service helped me build a profitable real estate portfolio. The market insights and strategic advice were invaluable.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'First-Time Buyer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
      content: 'As a first-time buyer, I was nervous about the process. The team made everything simple and stress-free. I couldn\'t be happier with my new home!',
      rating: 5,
    },
    {
      name: 'David Thompson',
      role: 'Property Seller',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      content: 'They sold my property above asking price in record time. Their marketing strategy and negotiation skills are truly exceptional.',
      rating: 5,
    },
    {
      name: 'Lisa Anderson',
      role: 'Luxury Home Buyer',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80',
      content: 'The luxury property service exceeded all expectations. They understood exactly what we wanted and delivered beyond our dreams.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Corporate Relocation',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&q=80',
      content: 'Their relocation service made our move across the country seamless. From finding the perfect neighborhood to settling in, they handled everything.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Client Success Stories
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-blue-900 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Don't just take our word for it. Hear from the families and investors we've helped achieve their real estate goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 text-amber-600/20" size={48} />
              
              <div className="flex items-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-amber-600"
                />
                <div>
                  <h4 className="font-bold text-blue-900 text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-amber-500 fill-current" size={18} />
                ))}
              </div>
              
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}