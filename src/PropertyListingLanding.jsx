import React, { useState, useEffect } from 'react';
import { Home, MapPin, Users, Search, Star, Compass, Building2, UtensilsCrossed, Trees, MessageCircle, Shield, Zap, TrendingUp, ChevronRight, Menu, X, CheckCircle, ArrowRight } from 'lucide-react';

const PropertyListingLanding = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = document.querySelectorAll('.animate-on-scroll');
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.8;
        if (isVisible && !section.classList.contains('visible')) {
          section.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <style>{`
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .animate-on-scroll.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(3deg); }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        .float-animation {
          animation: float 6s ease-in-out infinite;
        }

        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .glass-effect {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .feature-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          backdrop-filter: blur(10px);
        }

        .feature-card:hover {
          transform: translateY(-12px) scale(1.02);
        }

        .nav-link {
          position: relative;
          transition: all 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #06b6d4, #3b82f6);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .glow-button {
          position: relative;
          overflow: hidden;
        }

        .glow-button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .glow-button:hover::before {
          width: 300px;
          height: 300px;
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }

        .category-card {
          transition: all 0.3s ease;
        }

        .category-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
      `}</style>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect shadow-2xl' : 'bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection('hero')}>
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Estatehouz
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="nav-link text-white hover:text-cyan-400 font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('categories')} className="nav-link text-white hover:text-cyan-400 font-medium">
                Categories
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="nav-link text-white hover:text-cyan-400 font-medium">
                How It Works
              </button>
              <button onClick={() => scrollToSection('contact')} className="glow-button px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full hover:shadow-xl transition-all duration-300">
                Get Started
              </button>
            </div>

            <button 
              className="md:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden glass-effect border-t border-white border-opacity-10">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-white hover:text-cyan-400 font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('categories')} className="block w-full text-left py-2 text-white hover:text-cyan-400 font-medium">
                Categories
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 text-white hover:text-cyan-400 font-medium">
                How It Works
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-white hover:text-cyan-400 font-medium">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 animate-on-scroll visible leading-tight mt-20">
            Discover What's
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent gradient-animate">
              Near You
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-on-scroll visible leading-relaxed">
            List your property, find amazing places nearby, and connect with owners. Houses, villas, farmhouses, restaurants - all in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-on-scroll visible">
            <button onClick={() => scrollToSection('categories')} className="glow-button px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full text-lg shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 flex items-center justify-center gap-2">
              Explore Listings
              <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-md text-white font-bold rounded-full text-lg border-2 border-white border-opacity-30 hover:bg-opacity-20 transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="mt-16 float-animation">
            <div className="inline-block p-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl shadow-2xl">
              <MapPin className="w-32 h-32 text-white" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">5K+</div>
              <div className="text-gray-300 text-sm font-medium">Active Listings</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-5xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-2">15K+</div>
              <div className="text-gray-300 text-sm font-medium">Happy Users</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-2">100+</div>
              <div className="text-gray-300 text-sm font-medium">Cities</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              What You Can Find
            </h2>
            <p className="text-xl text-gray-300">Explore diverse property types and venues near you</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="category-card bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-blue-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Home className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Houses</h3>
              <p className="text-gray-300">
                Browse residential properties for rent or sale in your area
              </p>
            </div>

            <div className="category-card bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-purple-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Building2 className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Villas</h3>
              <p className="text-gray-300">
                Discover luxury villas and premium properties
              </p>
            </div>

            <div className="category-card bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-green-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Trees className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Farm Houses</h3>
              <p className="text-gray-300">
                Find peaceful farmhouses and rural retreats
              </p>
            </div>

            <div className="category-card bg-gradient-to-br from-orange-600 to-orange-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-orange-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <UtensilsCrossed className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Restaurants</h3>
              <p className="text-gray-300">
                Explore dining venues and food establishments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-300">Everything you need to list, discover, and connect</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="feature-card bg-gradient-to-br from-cyan-600 to-cyan-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-cyan-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <MapPin className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Location-Based Search</h3>
              <p className="text-gray-300 leading-relaxed">
                Find properties and venues near you with our smart location-based discovery system.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-blue-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Search className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Easy Listing</h3>
              <p className="text-gray-300 leading-relaxed">
                List your property in minutes with our simple, intuitive interface. Add photos, details, and pricing.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-purple-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <MessageCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Direct Connect</h3>
              <p className="text-gray-300 leading-relaxed">
                Connect directly with property owners and potential buyers through built-in messaging.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-pink-600 to-pink-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-pink-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Verified Listings</h3>
              <p className="text-gray-300 leading-relaxed">
                All listings are verified for authenticity. Browse with confidence and peace of mind.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-green-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Compass className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Smart Filters</h3>
              <p className="text-gray-300 leading-relaxed">
                Advanced filters help you find exactly what you're looking for based on your preferences.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-indigo-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Secure Platform</h3>
              <p className="text-gray-300 leading-relaxed">
                Your data is protected with industry-standard security. Safe transactions guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-300">Get started in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                1
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Sign Up</h3>
              <p className="text-gray-300 text-lg">Create your free account in seconds. No credit card required.</p>
            </div>

            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                2
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">List or Browse</h3>
              <p className="text-gray-300 text-lg">List your property or search nearby listings with location filters.</p>
            </div>

            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                3
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Connect & Deal</h3>
              <p className="text-gray-300 text-lg">Message owners directly and finalize your deal securely.</p>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-blue-500 border-opacity-30">
              <h3 className="text-3xl font-bold text-white mb-6">For Listers</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-cyan-300" />
                  <span className="text-lg text-gray-200">Reach thousands of potential buyers or renters</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-cyan-300" />
                  <span className="text-lg text-gray-200">Manage multiple listings from one dashboard</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-cyan-300" />
                  <span className="text-lg text-gray-200">Respond to inquiries instantly with in-app chat</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-cyan-300" />
                  <span className="text-lg text-gray-200">Upload unlimited photos and details</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-purple-500 border-opacity-30">
              <h3 className="text-3xl font-bold text-white mb-6">For Seekers</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-pink-300" />
                  <span className="text-lg text-gray-200">Discover properties near your location instantly</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-pink-300" />
                  <span className="text-lg text-gray-200">Filter by type, price, amenities, and more</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-pink-300" />
                  <span className="text-lg text-gray-200">Save favorites and get notified of new listings</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-pink-300" />
                  <span className="text-lg text-gray-200">Contact owners directly without middlemen</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900">
        <div className="max-w-4xl mx-auto text-center animate-on-scroll">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Join thousands of users listing and discovering amazing properties. Start your journey today!
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="glow-button inline-block px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-300">
              List Your Property
            </button>
            <button className="inline-block px-10 py-5 bg-white bg-opacity-10 backdrop-blur-md text-white rounded-full font-bold text-xl border-2 border-white border-opacity-30 hover:bg-opacity-20 transition-all duration-300">
              Browse Listings
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 backdrop-blur-md text-gray-300 py-12 px-4 border-t border-white border-opacity-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Estatehouz</span>
              </div>
              <p className="text-sm text-gray-400">Your trusted platform for property listings</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Categories</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Houses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Villas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Farm Houses</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Restaurants</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How It Works</button></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://estatehouz.onrender.com/contact" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="https://estatehouz.onrender.com/contact" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="https://estatehouz.onrender.com/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="https://estatehouz.onrender.com/terms-and-conditions" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white border-opacity-10 pt-8 text-center">
            <p className="text-sm text-gray-400">&copy; 2025 Estatehouz. All rights reserved. Connecting properties and people.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PropertyListingLanding;