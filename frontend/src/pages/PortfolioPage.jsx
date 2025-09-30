import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { mockData } from '../mock';

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showBeforeAfter, setShowBeforeAfter] = useState({});

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'Residential', label: 'Residential' },
    { id: 'Commercial', label: 'Commercial' },
    { id: 'Custom Art', label: 'Custom Art' }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? mockData.portfolio 
    : mockData.portfolio.filter(project => project.category === selectedCategory);

  const toggleBeforeAfter = (projectId) => {
    setShowBeforeAfter(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white p-6 border-b flex justify-between items-center">
            <h3 className="heading-lg text-stone-800">{project.title}</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-stone-100 rounded-full transition-colors duration-200"
            >
              <X size={24} />
            </button>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
              <div>
                <div className="mb-4">
                  <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-stone-800 mb-2">Project Details:</h4>
                    <ul className="space-y-2 text-stone-600">
                      <li>• Premium marble installation</li>
                      <li>• Custom design and fabrication</li>
                      <li>• Professional installation</li>
                      <li>• Lifetime warranty included</li>
                    </ul>
                  </div>
                  
                  {project.beforeImage && (
                    <div>
                      <h4 className="font-semibold text-stone-800 mb-3">Before & After:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-stone-600 mb-2">Before</p>
                          <img
                            src={project.beforeImage}
                            alt="Before"
                            className="w-full aspect-video object-cover rounded-lg"
                          />
                        </div>
                        <div>
                          <p className="text-sm text-stone-600 mb-2">After</p>
                          <img
                            src={project.image}
                            alt="After"
                            className="w-full aspect-video object-cover rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-stone-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="display-lg text-stone-800 mb-6">
              Our Portfolio
            </h1>
            <p className="text-lg text-stone-600 mb-8 leading-relaxed">
              Explore our collection of stunning marble and stone installations that showcase our commitment to luxury craftsmanship and attention to detail.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-stone-200 sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-stone-600">
              <Filter size={20} />
              <span className="font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-stone-800 shadow-md'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <p className="text-stone-600">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} 
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={project.id}
                className="group luxury-card overflow-hidden cursor-pointer animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={showBeforeAfter[project.id] ? project.beforeImage : project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Before/After Toggle */}
                  {project.beforeImage && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBeforeAfter(project.id);
                      }}
                      className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-stone-800 hover:bg-white transition-colors duration-200"
                    >
                      {showBeforeAfter[project.id] ? 'After' : 'Before'}
                    </button>
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-medium text-white bg-black/50 backdrop-blur-sm px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm opacity-90">Click to view details</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="heading-md text-stone-800 mb-2 group-hover:text-yellow-600 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-stone-400 mb-4">
                <Filter size={48} className="mx-auto" />
              </div>
              <h3 className="heading-md text-stone-600 mb-2">No projects found</h3>
              <p className="text-stone-500">Try selecting a different category to view more projects.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-stone-800 mb-2">500+</div>
              <div className="text-stone-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-stone-800 mb-2">15+</div>
              <div className="text-stone-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-stone-800 mb-2">200+</div>
              <div className="text-stone-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-stone-800 mb-2">100%</div>
              <div className="text-stone-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-amber-500">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-xl text-stone-800 mb-4">
              Inspired by What You See?
            </h2>
            <p className="text-lg text-stone-700 mb-8 leading-relaxed">
              Let us create something beautiful for your space. Get a free consultation and quote today.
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

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />

      <Footer />
    </div>
  );
};

export default PortfolioPage;