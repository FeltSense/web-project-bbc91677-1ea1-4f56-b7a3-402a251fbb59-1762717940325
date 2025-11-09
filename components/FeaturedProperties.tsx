'use client';

import { MapPin, Bed, Bath, Square } from 'lucide-react';

export default function FeaturedProperties() {
  const properties = [
    {
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
      title: 'Modern Luxury Villa',
      location: 'Beverly Hills, CA',
      price: '$4,850,000',
      beds: 5,
      baths: 4,
      sqft: '4,200',
    },
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
      title: 'Contemporary Penthouse',
      location: 'Manhattan, NY',
      price: '$3,200,000',
      beds: 3,
      baths: 3,
      sqft: '2,800',
    },
    {
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      title: 'Waterfront Estate',
      location: 'Miami Beach, FL',
      price: '$6,500,000',
      beds: 6,
      baths: 5,
      sqft: '5,500',
    },
  ];

  return (
    <section id="properties" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-4 block">
            Featured Listings
          </span>
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-blue-900 mb-6">
            Exceptional Properties
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Explore our curated selection of premium properties in the most sought-after locations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-64">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-full font-bold">
                  {property.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-blue-900 mb-2">
                  {property.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-1 text-gray-700">
                    <Bed size={18} />
                    <span className="text-sm font-medium">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-700">
                    <Bath size={18} />
                    <span className="text-sm font-medium">{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-700">
                    <Square size={18} />
                    <span className="text-sm font-medium">{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-gradient-to-r from-blue-900 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            View All Properties
          </a>
        </div>
      </div>
    </section>
  );
}