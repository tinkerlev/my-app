import React from 'react';
import { Award, Users, Clock, Star, Heart, Shield } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockData } from '../mock';

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion for Craft',
      description: 'We approach every project with genuine passion for marble artistry and dedication to perfection.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous quality control ensures every installation meets our exceptional standards.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your vision and satisfaction drive everything we do, from design to installation.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Continuous pursuit of excellence in craftsmanship, service, and innovation.'
    }
  ];

  const team = [
    {
      name: 'Marco Rossi',
      role: 'Master Craftsman & Founder',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face',
      experience: '25+ years',
      description: 'Trained in traditional Italian marble craftsmanship, Marco brings decades of expertise to every project.'
    },
    {
      name: 'Sofia Italiano',
      role: 'Design Director',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=300&h=300&fit=crop&crop=face',
      experience: '15+ years',
      description: 'Sofia specializes in creating stunning marble designs that blend classic elegance with modern aesthetics.'
    },
    {
      name: 'Alessandro Chen',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
      experience: '12+ years',
      description: 'Alessandro ensures seamless project execution from initial consultation to final installation.'
    }
  ];

  const timeline = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'Marco Rossi established Marmoreria Italmar with a vision to bring authentic Italian craftsmanship to every project.'
    },
    {
      year: '2012',
      title: 'Showroom Expansion',
      description: 'Opened our flagship showroom, showcasing an extensive collection of premium marble and natural stones.'
    },
    {
      year: '2016',
      title: 'Commercial Division',
      description: 'Launched commercial services, completing major projects for hotels, restaurants, and corporate offices.'
    },
    {
      year: '2020',
      title: '500th Project',
      description: 'Celebrated our 500th completed project milestone, marking over a decade of excellence.'
    },
    {
      year: '2023',
      title: 'Award Recognition',
      description: 'Received "Excellence in Craftsmanship" award from the National Stone Industry Association.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="display-lg text-stone-800 mb-6">
              About Marmoreria Italmar
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              For over 15 years, we've been transforming spaces with premium marble and stone craftsmanship, 
              bringing Italian artistry and modern excellence to every project we touch.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="heading-xl text-stone-800 mb-6">Our Story</h2>
                <div className="space-y-4 text-stone-600 leading-relaxed">
                  <p>
                    Founded in 2008 by master craftsman Marco Rossi, Marmoreria Italmar was born from a passion 
                    for authentic Italian marble artistry. Having trained under master stoneworkers in Carrara, 
                    Italy, Marco brought centuries-old techniques to create a company that honors tradition 
                    while embracing modern innovation.
                  </p>
                  <p>
                    What started as a small family business has grown into the region's premier marble and stone 
                    specialist, serving both residential and commercial clients who demand nothing but the finest 
                    craftsmanship. Every project reflects our commitment to excellence, precision, and the 
                    timeless beauty of natural stone.
                  </p>
                  <p>
                    Today, with over 500 completed projects and countless satisfied clients, we continue to 
                    honor our heritage while pushing the boundaries of what's possible in marble design and 
                    installation. Each piece tells a story, and we're proud to be part of yours.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square">
                  <img 
                    src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop"
                    alt="Marble craftsmanship"
                    className="w-full h-full object-cover rounded-xl luxury-card"
                  />
                </div>
                <div className="aspect-square mt-8">
                  <img 
                    src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop"
                    alt="Marble installation"
                    className="w-full h-full object-cover rounded-xl luxury-card"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl text-stone-800 mb-4">Our Values</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              These core values guide every decision we make and every project we complete
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div 
                  key={index}
                  className="text-center luxury-card p-8 animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="heading-md text-stone-800 mb-3">{value.title}</h3>
                  <p className="text-stone-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl text-stone-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Our skilled artisans and designers bring decades of combined experience to every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div 
                key={index}
                className="text-center luxury-card p-8 animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="heading-md text-stone-800 mb-2">{member.name}</h3>
                <p className="text-yellow-600 font-semibold mb-2">{member.role}</p>
                <div className="text-sm text-stone-500 mb-4">{member.experience} Experience</div>
                <p className="text-stone-600 text-sm leading-relaxed">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-stone-800 to-stone-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl mb-4">Our Journey</h2>
            <p className="text-lg text-stone-300 max-w-2xl mx-auto">
              Milestones that define our commitment to excellence in marble craftsmanship
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-400 to-amber-500"></div>

              {timeline.map((event, index) => (
                <div 
                  key={index}
                  className={`relative flex items-center mb-12 animate-fade-up ${
                    index % 2 === 0 ? 'justify-start' : 'justify-end'
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-400 rounded-full border-4 border-stone-800"></div>
                  
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="luxury-card p-6 bg-white/10 backdrop-blur-sm">
                      <div className="text-2xl font-bold text-yellow-400 mb-2">{event.year}</div>
                      <h3 className="text-lg font-semibold mb-3">{event.title}</h3>
                      <p className="text-stone-300 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-xl text-stone-800 mb-4">By the Numbers</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Our achievements reflect our dedication to excellence and client satisfaction
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Projects Completed", icon: Award },
              { number: "15+", label: "Years of Excellence", icon: Clock },
              { number: "200+", label: "Happy Clients", icon: Users },
              { number: "100%", label: "Satisfaction Rate", icon: Star }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index}
                  className="text-center animate-fade-up"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon size={32} className="text-white" />
                  </div>
                  <div className="text-4xl font-bold text-stone-800 mb-2">{stat.number}</div>
                  <div className="text-stone-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-amber-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-xl text-stone-800 mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              Experience the Italmar difference. Let our master craftsmen transform your space with premium marble and stone solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/quote" className="bg-white text-stone-800 px-8 py-4 rounded-lg font-semibold hover:bg-stone-50 transition-all duration-200 shadow-lg hover:shadow-xl">
                Get Free Quote
              </a>
              <a href="/contact" className="border-2 border-stone-700 text-stone-700 px-8 py-4 rounded-lg font-semibold hover:bg-stone-700 hover:text-white transition-all duration-200">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;