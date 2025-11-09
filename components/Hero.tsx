'use client';

import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury Home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-block mb-6">
            <span className="bg-amber-600/20 text-amber-400 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border border-amber-400/30">
              Premium Real Estate Services
            </span>
          </div>
          
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            Find Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Dream Home
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl">
            Discover exceptional properties with unmatched service. We turn your real estate dreams into reality with expertise, integrity, and dedication.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#properties"
              className="group bg-gradient-to-r from-amber-600 to-amber-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <span>Explore Properties</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            
            <a
              href="#contact"
              className="group bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <Play size={20} className="fill-current" />
              <span>Schedule Consultation</span>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/20">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white font-serif mb-2">500+</div>
              <div className="text-gray-300 text-sm md:text-base">Properties Sold</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white font-serif mb-2">98%</div>
              <div className="text-gray-300 text-sm md:text-base">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-white font-serif mb-2">15+</div>
              <div className="text-gray-300 text-sm md:text-base">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}