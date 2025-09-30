import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Clock, CheckCircle, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockData } from '../mock';

const HomePage = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({});

  // Scroll reveal effect
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '-50px'
    });

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => 
        (prev + 1) % mockData.testimonials.length
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { number: "500+", label: "Projects Completed", icon: Award },
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "200+", label: "Happy Clients", icon: Users },
    { number: "100%", label: "Satisfaction Rate", icon: Star }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-stone-50 via-amber-50 to-stone-100">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-yellow-400/20 to-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-stone-400/20 to-stone-600/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="animate-fade-up">
              <h1 className="display-xl text-stone-800 mb-6">
                Luxury <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-amber-600">Marble</span>
                <br />& Stone Craftsmanship
              </h1>
            </div>
            
            <div className="animate-fade-up animate-delay-200">
              <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto leading-relaxed">
                Transform your space with premium marble and stone solutions. From elegant countertops to stunning flooring, we bring Italian craftsmanship to every project.
              </p>
            </div>

            <div className="animate-fade-up animate-delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/quote" className="btn-primary">
                Get Free Quote <ArrowRight size={18} />
              </Link>
              <Link to="/portfolio" className="btn-secondary">
                View Portfolio
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="animate-fade-up animate-delay-600 flex flex-wrap justify-center items-center gap-8 text-stone-600">
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                <span className="font-medium">Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                <span className="font-medium">15+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                <span className="font-medium">Lifetime Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={24} className="text-stone-400" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  data-reveal
                  id={`stat-${index}`}
                  className={`text-center transform transition-all duration-700 ${
                    isVisible[`stat-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 0.2}s` }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div className="text-3xl font-bold text-stone-800 mb-2">{stat.number}</div>
                  <div className="text-stone-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div 
            data-reveal
            id="services-header"
            className={`text-center mb-16 transform transition-all duration-700 ${
              isVisible['services-header'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <h2 className="heading-xl text-stone-800 mb-4">Our Premium Services</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              We specialize in luxury marble and stone installations for both residential and commercial projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.services.map((service, index) => (
              <div 
                key={service.id}
                data-reveal
                id={`service-${index}`}
                className={`luxury-card p-6 transform transition-all duration-700 ${
                  isVisible[`service-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="heading-md text-stone-800 mb-2">{service.title}</h3>
                <p className="text-stone-600 mb-4 text-sm leading-relaxed">{service.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-yellow-600">{service.priceRange}</span>
                  <Link 
                    to="/services" 
                    className="text-stone-600 hover:text-yellow-600 transition-colors duration-200 font-medium"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div 
            data-reveal
            id="portfolio-header"
            className={`text-center mb-16 transform transition-all duration-700 ${
              isVisible['portfolio-header'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <h2 className="heading-xl text-stone-800 mb-4">Recent Projects</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Discover our latest marble and stone installations that showcase our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.portfolio.slice(0, 6).map((project, index) => (
              <div 
                key={project.id}
                data-reveal
                id={`project-${index}`}
                className={`group luxury-card overflow-hidden transform transition-all duration-700 ${
                  isVisible[`project-${index}`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="heading-md text-stone-800 mb-2">{project.title}</h3>
                  <p className="text-stone-600 text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/portfolio" className="btn-primary">
              View All Projects <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-stone-800 to-stone-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="heading-xl mb-4">What Our Clients Say</h2>
            <p className="text-lg text-stone-300 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {mockData.testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`transition-all duration-500 ${
                    index === currentTestimonial
                      ? 'opacity-100 transform translate-x-0'
                      : 'opacity-0 transform translate-x-10 absolute inset-0'
                  }`}
                >
                  <div className="text-center">
                    <div className="flex justify-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={24} 
                          className="text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                    <blockquote className="text-xl text-stone-300 mb-8 leading-relaxed italic">
                      "{testimonial.content}"
                    </blockquote>
                    <div className="flex items-center justify-center space-x-4">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-4 border-yellow-400"
                      />
                      <div className="text-left">
                        <div className="text-lg font-semibold text-white">{testimonial.name}</div>
                        <div className="text-stone-400">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {mockData.testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial 
                      ? 'bg-yellow-400 scale-125' 
                      : 'bg-stone-600 hover:bg-stone-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-amber-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-xl text-stone-800 mb-4">
              Ready to Transform Your Space?
            </h2>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              Get a free consultation and quote for your marble and stone project. Our experts are ready to bring your vision to life.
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

export default HomePage;