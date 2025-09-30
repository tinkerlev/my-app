import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockData } from '../mock';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    serviceType: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      serviceType: ''
    });
    setIsSubmitted(false);
  };

  const serviceTypes = [
    'Kitchen Countertops',
    'Bathroom Renovation',
    'Floor Installation', 
    'Commercial Project',
    'Custom Sculpture',
    'General Inquiry'
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      value: mockData.company.phone,
      description: 'Speak directly with our marble experts',
      action: `tel:${mockData.company.phone.replace(/\D/g, '')}`
    },
    {
      icon: Mail,
      title: 'Email Us',
      value: mockData.company.email,
      description: 'Send us your project details',
      action: `mailto:${mockData.company.email}`
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      value: mockData.company.address,
      description: 'See our showroom and samples',
      action: '#'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      value: 'Mon-Fri: 8AM-6PM\nSat: 9AM-4PM',
      description: 'Sunday: Closed',
      action: null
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
              Contact Us
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Ready to transform your space with premium marble and stone? Get in touch with our experts for a free consultation and personalized quote.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Methods */}
              <div className="lg:col-span-1">
                <h2 className="heading-lg text-stone-800 mb-8">Get In Touch</h2>
                <div className="space-y-6">
                  {contactMethods.map((method, index) => {
                    const Icon = method.icon;
                    return (
                      <div 
                        key={index}
                        className="luxury-card p-6 hover:shadow-lg transition-shadow duration-300"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon size={24} className="text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-stone-800 mb-1">{method.title}</h3>
                            {method.action ? (
                              <a 
                                href={method.action}
                                className="text-yellow-600 hover:text-yellow-700 transition-colors duration-200 block mb-1"
                              >
                                {method.value}
                              </a>
                            ) : (
                              <div className="text-stone-700 mb-1 whitespace-pre-line">{method.value}</div>
                            )}
                            <p className="text-sm text-stone-600">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Emergency Contact */}
                <div className="luxury-card p-6 bg-red-50 border-2 border-red-200 mt-6">
                  <h3 className="font-semibold text-red-800 mb-2">Emergency Service</h3>
                  <p className="text-sm text-red-700 mb-3">
                    For urgent marble repairs or emergency installations:
                  </p>
                  <a 
                    href="tel:5551234567"
                    className="text-red-600 font-semibold hover:text-red-700 transition-colors duration-200"
                  >
                    Emergency Hotline: (555) 123-HELP
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                {isSubmitted ? (
                  <div className="luxury-card p-8 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h3 className="heading-lg text-stone-800 mb-4">Message Sent Successfully!</h3>
                    <p className="text-stone-600 mb-6">
                      Thank you for contacting us. We'll get back to you within 24 hours.
                    </p>
                    <button 
                      onClick={resetForm}
                      className="btn-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <div className="luxury-card p-8">
                    <h2 className="heading-lg text-stone-800 mb-6">Send us a Message</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-stone-800 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            required
                            className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-stone-800 mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            required
                            className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                            placeholder="your@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-stone-800 mb-2">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                            placeholder="(555) 123-4567"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-stone-800 mb-2">
                            Service Type
                          </label>
                          <select
                            value={formData.serviceType}
                            onChange={(e) => handleInputChange('serviceType', e.target.value)}
                            className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                          >
                            <option value="">Select a service</option>
                            {serviceTypes.map((service, index) => (
                              <option key={index} value={service}>{service}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-stone-800 mb-2">
                          Subject *
                        </label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          required
                          className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                          placeholder="What's your project about?"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-stone-800 mb-2">
                          Message *
                        </label>
                        <textarea
                          value={formData.message}
                          onChange={(e) => handleInputChange('message', e.target.value)}
                          required
                          rows={6}
                          className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                          placeholder="Tell us about your project, timeline, budget, and any specific requirements..."
                        />
                      </div>

                      <div className="bg-stone-50 p-4 rounded-lg">
                        <p className="text-sm text-stone-600">
                          By submitting this form, you agree to our privacy policy and consent to being contacted about your marble project inquiry.
                        </p>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full btn-primary justify-center ${
                          isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                        }`}
                      >
                        {isSubmitting ? 'Sending Message...' : 'Send Message'}
                        <Send size={18} />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-xl text-stone-800 mb-4">Visit Our Showroom</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              See our extensive collection of premium marble and stone samples in person. Schedule an appointment for personalized consultation.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="luxury-card overflow-hidden">
              {/* Map Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-stone-200 to-stone-300 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={48} className="text-stone-500 mx-auto mb-4" />
                  <p className="text-stone-600 mb-2">Interactive Map</p>
                  <p className="text-sm text-stone-500">{mockData.company.address}</p>
                </div>
              </div>
              
              <div className="p-6 bg-white">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <MapPin size={24} className="text-yellow-600" />
                    </div>
                    <h3 className="font-semibold text-stone-800 mb-1">Address</h3>
                    <p className="text-sm text-stone-600">{mockData.company.address}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Clock size={24} className="text-yellow-600" />
                    </div>
                    <h3 className="font-semibold text-stone-800 mb-1">Hours</h3>
                    <p className="text-sm text-stone-600">Mon-Fri: 8AM-6PM<br />Sat: 9AM-4PM</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Phone size={24} className="text-yellow-600" />
                    </div>
                    <h3 className="font-semibold text-stone-800 mb-1">Call Ahead</h3>
                    <p className="text-sm text-stone-600">
                      <a href={`tel:${mockData.company.phone.replace(/\D/g, '')}`} className="text-yellow-600 hover:text-yellow-700">
                        {mockData.company.phone}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading-xl text-stone-800 mb-4">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                question: "How long does a typical marble installation take?",
                answer: "Most residential projects take 1-3 days, depending on the scope. Commercial projects vary based on size and complexity. We'll provide a detailed timeline during consultation."
              },
              {
                question: "Do you provide free estimates?",
                answer: "Yes! We offer free consultations and detailed estimates for all projects. Our experts will visit your location to provide accurate measurements and pricing."
              },
              {
                question: "What warranty do you offer?",
                answer: "We provide a lifetime warranty on all marble installations, covering workmanship and materials. This demonstrates our confidence in quality craftsmanship."
              },
              {
                question: "Can you match existing marble?",
                answer: "Our experts can help you find the closest possible match to existing marble. We have access to a wide variety of natural stones and can source specialty materials."
              }
            ].map((faq, index) => (
              <div key={index} className="luxury-card p-6">
                <h3 className="font-semibold text-stone-800 mb-3">{faq.question}</h3>
                <p className="text-stone-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;