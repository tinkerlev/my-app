import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { mockData } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/quote', label: 'Get Quote' }
  ];

  const services = [
    'Marble Countertops',
    'Stone Flooring', 
    'Custom Sculptures',
    'Commercial Projects'
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: 'https://www.instagram.com/marmoleriaitalmar/', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-stone-900 text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                  <span className="text-2xl font-bold text-stone-800">MI</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">{mockData.company.name}</h3>
                  <p className="text-stone-400 text-sm">{mockData.company.tagline}</p>
                </div>
              </div>
              
              <p className="text-stone-300 mb-6 leading-relaxed max-w-md">
                {mockData.company.description}. We bring luxury and elegance to every project with our premium marble and stone solutions.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-stone-300">
                  <Phone size={16} className="text-yellow-400" />
                  <span>{mockData.company.phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-300">
                  <Mail size={16} className="text-yellow-400" />
                  <span>{mockData.company.email}</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-300">
                  <MapPin size={16} className="text-yellow-400" />
                  <span>{mockData.company.address}</span>
                </div>
                <div className="flex items-center space-x-3 text-stone-300">
                  <Clock size={16} className="text-yellow-400" />
                  <span>Mon-Fri: 8AM-6PM, Sat: 9AM-4PM</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-yellow-400">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link 
                      to={link.path}
                      className="text-stone-300 hover:text-yellow-400 transition-colors duration-200 block py-1"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link 
                    to="/about"
                    className="text-stone-300 hover:text-yellow-400 transition-colors duration-200 block py-1"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/contact"
                    className="text-stone-300 hover:text-yellow-400 transition-colors duration-200 block py-1"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-yellow-400">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link 
                      to="/services"
                      className="text-stone-300 hover:text-yellow-400 transition-colors duration-200 block py-1"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-stone-800 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-center lg:text-left">
              <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
              <p className="text-stone-400">Get the latest news and exclusive offers</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 bg-stone-800 border border-stone-700 rounded-lg text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent min-w-64"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-stone-800 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-stone-400 text-sm text-center lg:text-left">
              <p>&copy; {currentYear} {mockData.company.name}. All rights reserved.</p>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-stone-800 rounded-lg flex items-center justify-center text-stone-400 hover:text-yellow-400 hover:bg-stone-700 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center space-x-4 text-sm text-stone-400">
              <a href="#" className="hover:text-yellow-400 transition-colors duration-200">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-yellow-400 transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;