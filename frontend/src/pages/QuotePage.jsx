import React, { useState, useEffect } from 'react';
import { Calculator, ArrowRight, Check, Phone, Mail } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { quoteCalculatorOptions, mockData } from '../mock';

const QuotePage = () => {
  const [formData, setFormData] = useState({
    projectType: '',
    marbleGrade: '',
    finish: '',
    squareFootage: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [calculatedPrice, setCalculatedPrice] = useState(null);
  const [showEstimate, setShowEstimate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculatePrice = () => {
    const { projectType, marbleGrade, finish, squareFootage } = formData;
    
    if (!projectType || !marbleGrade || !finish || !squareFootage) {
      return null;
    }

    const projectTypeData = quoteCalculatorOptions.projectTypes.find(p => p.value === projectType);
    const marbleGradeData = quoteCalculatorOptions.marbleGrades.find(g => g.value === marbleGrade);
    const finishData = quoteCalculatorOptions.finishes.find(f => f.value === finish);

    if (!projectTypeData || !marbleGradeData || !finishData) {
      return null;
    }

    const basePrice = marbleGradeData.price;
    const multiplier = projectTypeData.multiplier;
    const additionalCost = finishData.additionalCost;
    const sqft = parseFloat(squareFootage);

    const pricePerSqft = (basePrice + additionalCost) * multiplier;
    const totalPrice = pricePerSqft * sqft;

    return {
      pricePerSqft: Math.round(pricePerSqft),
      totalPrice: Math.round(totalPrice),
      breakdown: {
        basePrice,
        multiplier,
        additionalCost,
        sqft
      }
    };
  };

  useEffect(() => {
    const price = calculatePrice();
    setCalculatedPrice(price);
    setShowEstimate(!!price);
  }, [formData.projectType, formData.marbleGrade, formData.finish, formData.squareFootage]);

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
      projectType: '',
      marbleGrade: '',
      finish: '',
      squareFootage: '',
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    setIsSubmitted(false);
    setShowEstimate(false);
    setCalculatedPrice(null);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-stone-50 to-amber-50 py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={32} className="text-green-600" />
              </div>
              <h1 className="heading-xl text-stone-800 mb-4">Quote Request Submitted!</h1>
              <p className="text-lg text-stone-600 mb-8">
                Thank you for your interest in our services. We've received your quote request and will contact you within 24 hours with a detailed proposal.
              </p>
              <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
                <h3 className="font-semibold text-stone-800 mb-4">What happens next:</h3>
                <ul className="text-left space-y-2 text-stone-600">
                  <li className="flex items-center space-x-2">
                    <Check size={16} className="text-green-500" />
                    <span>Our expert will review your project details</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check size={16} className="text-green-500" />
                    <span>Schedule a free consultation at your location</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Check size={16} className="text-green-500" />
                    <span>Provide detailed measurements and final quote</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={resetForm} className="btn-primary">
                  Request Another Quote
                </button>
                <a href="/" className="btn-secondary">
                  Back to Home
                </a>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="display-lg text-stone-800 mb-6">
              Get Your Free Quote
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Use our instant calculator to get an estimated price for your marble project, then provide your details for a detailed consultation.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Calculator Form */}
              <div>
                <div className="luxury-card p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <Calculator size={24} className="text-yellow-600" />
                    <h2 className="heading-lg text-stone-800">Project Calculator</h2>
                  </div>

                  <form className="space-y-6">
                    {/* Project Type */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-3">
                        Project Type *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {quoteCalculatorOptions.projectTypes.map((type) => (
                          <label 
                            key={type.value}
                            className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 ${
                              formData.projectType === type.value
                                ? 'border-yellow-400 bg-yellow-50'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="projectType"
                              value={type.value}
                              checked={formData.projectType === type.value}
                              onChange={(e) => handleInputChange('projectType', e.target.value)}
                              className="sr-only"
                            />
                            <div className="text-sm font-medium text-stone-800">{type.label}</div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Marble Grade */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-3">
                        Marble Grade *
                      </label>
                      <div className="space-y-3">
                        {quoteCalculatorOptions.marbleGrades.map((grade) => (
                          <label 
                            key={grade.value}
                            className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 flex justify-between items-center ${
                              formData.marbleGrade === grade.value
                                ? 'border-yellow-400 bg-yellow-50'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <div>
                              <input
                                type="radio"
                                name="marbleGrade"
                                value={grade.value}
                                checked={formData.marbleGrade === grade.value}
                                onChange={(e) => handleInputChange('marbleGrade', e.target.value)}
                                className="sr-only"
                              />
                              <div className="text-sm font-medium text-stone-800">{grade.label}</div>
                            </div>
                            <div className="text-sm font-bold text-yellow-600">
                              ${grade.price}/sq ft
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Finish */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-3">
                        Finish Type *
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {quoteCalculatorOptions.finishes.map((finish) => (
                          <label 
                            key={finish.value}
                            className={`cursor-pointer p-4 border-2 rounded-lg transition-all duration-200 ${
                              formData.finish === finish.value
                                ? 'border-yellow-400 bg-yellow-50'
                                : 'border-stone-200 hover:border-stone-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="finish"
                              value={finish.value}
                              checked={formData.finish === finish.value}
                              onChange={(e) => handleInputChange('finish', e.target.value)}
                              className="sr-only"
                            />
                            <div className="text-sm font-medium text-stone-800">{finish.label}</div>
                            {finish.additionalCost > 0 && (
                              <div className="text-xs text-stone-600">+${finish.additionalCost}/sq ft</div>
                            )}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Square Footage */}
                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-3">
                        Square Footage *
                      </label>
                      <input
                        type="number"
                        value={formData.squareFootage}
                        onChange={(e) => handleInputChange('squareFootage', e.target.value)}
                        placeholder="Enter square footage"
                        className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                        min="1"
                        step="0.1"
                      />
                    </div>
                  </form>
                </div>
              </div>

              {/* Estimate & Contact Form */}
              <div className="space-y-8">
                {/* Price Estimate */}
                {showEstimate && calculatedPrice && (
                  <div className="luxury-card p-8 bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-200">
                    <h3 className="heading-lg text-stone-800 mb-6">Estimated Price</h3>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2">
                        <span className="text-stone-600">Price per sq ft:</span>
                        <span className="text-xl font-bold text-stone-800">
                          ${calculatedPrice.pricePerSqft}
                        </span>
                      </div>
                      <div className="flex justify-between items-center py-2 border-t border-yellow-200">
                        <span className="text-stone-600">Total estimated cost:</span>
                        <span className="text-2xl font-bold text-yellow-600">
                          ${calculatedPrice.totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-white/50 rounded-lg">
                      <p className="text-sm text-stone-600">
                        *This is an estimate based on your selections. Final pricing may vary based on specific requirements, measurements, and additional services.
                      </p>
                    </div>
                  </div>
                )}

                {/* Contact Form */}
                <div className="luxury-card p-8">
                  <h3 className="heading-lg text-stone-800 mb-6">Get Detailed Quote</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-stone-800 mb-2">
                          Email *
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

                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        required
                        className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-stone-800 mb-2">
                        Project Details
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        rows={4}
                        className="w-full px-4 py-3 border-2 border-stone-200 rounded-lg focus:border-yellow-400 focus:outline-none transition-colors duration-200"
                        placeholder="Tell us more about your project, timeline, and any specific requirements..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full btn-primary justify-center ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isSubmitting ? 'Submitting...' : 'Request Detailed Quote'}
                      <ArrowRight size={18} />
                    </button>
                  </form>
                </div>

                {/* Contact Info */}
                <div className="luxury-card p-8 bg-stone-800 text-white">
                  <h3 className="heading-lg mb-6">Prefer to Call?</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Phone size={20} className="text-yellow-400" />
                      <span className="text-lg">{mockData.company.phone}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail size={20} className="text-yellow-400" />
                      <span className="text-lg">{mockData.company.email}</span>
                    </div>
                  </div>
                  <p className="text-stone-300 mt-6 text-sm">
                    Our experts are available Mon-Fri 8AM-6PM, Sat 9AM-4PM to discuss your project and provide personalized recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default QuotePage;