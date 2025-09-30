import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Star, Clock, Award, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockData } from '../mock';

const ServicesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'custom', label: 'Custom Art' }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Free Consultation',
      description: 'We visit your space and discuss your vision, providing expert recommendations.',
      icon: Users
    },
    {
      step: 2,
      title: 'Design & Quote',
      description: 'Custom design creation with detailed measurements and transparent pricing.',
      icon: Award
    },
    {
      step: 3,
      title: 'Professional Installation',
      description: 'Skilled craftsmen handle every detail with precision and care.',
      icon: Clock
    },
    {
      step: 4,
      title: 'Quality Assurance',
      description: 'Final inspection and lifetime warranty for your peace of mind.',
      icon: Star
    }
  ];

  const whyChooseUs = [
    'Licensed & fully insured professionals',
    '15+ years of marble craftsmanship experience',
    'Premium Italian marble and natural stones',
    'Custom design and fabrication services',
    'Lifetime warranty on all installations',
    'Free consultations and competitive pricing',
    'Expert project management from start to finish',
    'Eco-friendly practices and sustainable materials'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="display-lg text-stone-800 mb-6">
              Premium Marble & Stone Services
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              From elegant countertops to stunning architectural features, we deliver exceptional craftsmanship for residential and commercial projects.
            </p>
            <Link to="/quote" className="btn-primary">
              Get Free Quote <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Filter */}
      <section className="py-12 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-stone-800 shadow-lg'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {mockData.services.map((service, index) => (
              <div 
                key={service.id}
                className="luxury-card p-8 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="aspect-video rounded-xl overflow-hidden mb-6 shadow-lg">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <h3 className="heading-lg text-stone-800">{service.title}</h3>
                  <span className="text-2xl font-bold text-yellow-600">{service.priceRange}</span>
                </div>
                
                <p className="text-stone-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-stone-800 mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <Check size={16} className="text-green-500 flex-shrink-0" />
                        <span className="text-stone-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to="/quote" 
                    className="btn-primary flex-1 justify-center"
                  >
                    Get Quote
                  </Link>
                  <Link 
                    to="/portfolio" 
                    className="btn-secondary flex-1 justify-center"
                  >
                    View Examples
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl text-stone-800 mb-4">Our Process</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              We follow a proven 4-step process to ensure exceptional results on every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div 
                  key={step.step}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto shadow-lg">
                      <Icon size={32} className="text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-stone-800 text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="heading-md text-stone-800 mb-3">{step.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-xl mb-6">Why Choose Marmoreria Italmar?</h2>
              <p className="text-lg text-stone-300 mb-8 leading-relaxed">
                With over 15 years of experience in luxury marble and stone craftsmanship, we bring unmatched expertise and attention to detail to every project.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseUs.map((reason, index) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-3 animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Check size={20} className="text-yellow-400 flex-shrink-0" />
                    <span className="text-stone-300">{reason}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/about" className="btn-primary">
                  Learn More About Us <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="luxury-card bg-white/10 p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">500+</div>
                <div className="text-stone-300">Projects Completed</div>
              </div>
              <div className="luxury-card bg-white/10 p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">15+</div>
                <div className="text-stone-300">Years Experience</div>
              </div>
              <div className="luxury-card bg-white/10 p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">200+</div>
                <div className="text-stone-300">Happy Clients</div>
              </div>
              <div className="luxury-card bg-white/10 p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">100%</div>
                <div className="text-stone-300">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Marble Types Section */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl text-stone-800 mb-4">Premium Marble Selection</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              We source the finest marble and natural stones from around the world
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.marbleTypes.map((marble, index) => (
              <div 
                key={index}
                className="luxury-card p-6 animate-fade-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <h3 className="heading-md text-stone-800 mb-3">{marble.name}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Origin:</span>
                    <span className="font-medium text-stone-800">{marble.origin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Color:</span>
                    <span className="font-medium text-stone-800">{marble.color}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Price:</span>
                    <span className="font-bold text-yellow-600">{marble.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-amber-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-xl text-stone-800 mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              Contact us today for a free consultation and personalized quote for your marble and stone project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote" className="bg-white text-stone-800 px-8 py-4 rounded-lg font-semibold hover:bg-stone-50 transition-all duration-200 shadow-lg hover:shadow-xl">
                Get Free Quote
              </Link>
              <Link to="/contact" className="border-2 border-stone-700 text-stone-700 px-8 py-4 rounded-lg font-semibold hover:bg-stone-700 hover:text-white transition-all duration-200">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;