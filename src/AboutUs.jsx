import React, { useState, useEffect } from 'react';
import { Ticket, Shield, Zap, Users, ChevronRight, Menu, X, Star, Clock, Lock, ArrowRight, CheckCircle } from 'lucide-react';

const TicketTradingLanding = () => {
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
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
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.5); }
          50% { box-shadow: 0 0 40px rgba(168, 85, 247, 0.8); }
        }

        .float-animation {
          animation: float 4s ease-in-out infinite;
        }

        .gradient-animate {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .glass-effect {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.95), rgba(59, 130, 246, 0.95));
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .feature-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          backdrop-filter: blur(10px);
        }

        .feature-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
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
          height: 3px;
          background: linear-gradient(90deg, #fbbf24, #f59e0b);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .stat-card {
          animation: fadeIn 0.8s ease-out forwards;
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

        .hero-gradient {
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1));
        }
      `}</style>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect shadow-2xl' : 'bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 shadow-lg'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => scrollToSection('hero')}>
              {/* Replace 'your-logo.png' with your actual logo image URL */}
              <img 
                src="/logo.png" 
                alt="BackUp Ticket Logo" 
                className="w-10 h-10 rounded object-contain transform group-hover:scale-110 transition-transform duration-300"
                // onError={(e) => {
                //   // Fallback to icon if image fails to load
                //   e.target.style.display = 'none';
                //   e.target.nextElementSibling.style.display = 'flex';
                // }}
              />
              <div className="w-10 h-10 bg-white rounded-lg items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg hidden">
                <Ticket className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-xl font-bold text-white">
                BackUp Ticket
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="nav-link text-white hover:text-yellow-300 font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="nav-link text-white hover:text-yellow-300 font-medium">
                How It Works
              </button>
              <button onClick={() => scrollToSection('about')} className="nav-link text-white hover:text-yellow-300 font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="glow-button px-6 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-full hover:shadow-xl transition-all duration-300">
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
          <div className="md:hidden glass-effect border-t border-white border-opacity-20">
            <div className="px-4 py-3 space-y-3">
              <button onClick={() => scrollToSection('features')} className="block w-full text-left py-2 text-white hover:text-yellow-300 font-medium">
                Features
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left py-2 text-white hover:text-yellow-300 font-medium">
                How It Works
              </button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-white hover:text-yellow-300 font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-white hover:text-yellow-300 font-medium">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          {/* <div className="animate-on-scroll visible">
            <div className="inline-block px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-sm font-bold mb-6 shadow-xl">
              🎉 #1 Trusted Ticket Trading Platform
            </div>
          </div> */}
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 animate-on-scroll visible leading-tight mt-20">
            Trade Your Tickets
            <br />
            <span className="bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent gradient-animate">
              Safely & Instantly
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto animate-on-scroll visible leading-relaxed">
            The ultimate marketplace for buying and selling tickets. Movies, concerts, buses, events - all in one secure platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-on-scroll visible">
            <button onClick={() => scrollToSection('features')} className="glow-button px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-full text-lg shadow-2xl hover:shadow-pink-500/50 transition-all duration-300 flex items-center justify-center gap-2">
              Explore Features
              <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => scrollToSection('how-it-works')} className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-md text-white font-bold rounded-full text-lg border-2 border-white border-opacity-30 hover:bg-opacity-20 transition-all duration-300">
              Learn More
            </button>
          </div>

          <div className="mt-16 float-animation">
            <div className="inline-block p-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl shadow-2xl">
              <Ticket className="w-32 h-32 text-white" />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
            <div className="stat-card bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-5xl font-extrabold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-2">10K+</div>
              <div className="text-gray-200 text-sm font-medium">Active Users</div>
            </div>
            <div className="stat-card bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl font-extrabold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-gray-200 text-sm font-medium">Support</div>
            </div>
            <div className="stat-card bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20" style={{ animationDelay: '0.4s' }}>
              <div className="text-5xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent mb-2">100%</div>
              <div className="text-gray-200 text-sm font-medium">Secure</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-300">Everything you need for seamless ticket trading</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="feature-card bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-purple-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Bank-Level Security</h3>
              <p className="text-gray-300 leading-relaxed">
                Military-grade encryption with Razorpay integration. Your transactions are protected by the same security banks use.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-blue-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Lightning Fast</h3>
              <p className="text-gray-300 leading-relaxed">
                List tickets in under 60 seconds. Our streamlined interface gets you selling faster than ever before.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-indigo-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Verified Community</h3>
              <p className="text-gray-300 leading-relaxed">
                Every user verified through multi-factor authentication. Trade with confidence in our trusted network.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-pink-600 to-pink-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-pink-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Star className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Smart Discovery</h3>
              <p className="text-gray-300 leading-relaxed">
                AI-powered search and recommendations help you find exactly what you're looking for instantly.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-green-600 to-green-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-green-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Clock className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Real-Time Alerts</h3>
              <p className="text-gray-300 leading-relaxed">
                Instant notifications keep you updated on every interaction. Never miss an opportunity.
              </p>
            </div>

            <div className="feature-card bg-gradient-to-br from-orange-600 to-orange-800 p-8 rounded-3xl shadow-2xl animate-on-scroll border border-orange-500 border-opacity-30">
              <div className="w-16 h-16 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <Lock className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Total Privacy</h3>
              <p className="text-gray-300 leading-relaxed">
                Complete control over your data. Delete your account anytime with one click. Your privacy matters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
              Simple Process
            </h2>
            <p className="text-xl text-gray-300">Get started in three easy steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                1
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Create Account</h3>
              <p className="text-gray-300 text-lg">Sign up with email verification and phone authentication in under 2 minutes.</p>
            </div>

            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                2
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">List or Browse</h3>
              <p className="text-gray-300 text-lg">Post your tickets or search thousands of verified listings with smart filters.</p>
            </div>

            <div className="text-center animate-on-scroll">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 text-white rounded-full flex items-center justify-center text-4xl font-black mx-auto mb-6 shadow-2xl">
                3
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Trade Securely</h3>
              <p className="text-gray-300 text-lg">Complete payment through Razorpay and coordinate transfer with built-in messaging.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-gradient-to-br from-indigo-900 via-blue-900 to-cyan-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                Built for Everyone
              </h2>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Created by passionate developers who understand the frustration of unused tickets and the need for a secure marketplace.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Our mission is simple: reduce waste, save money, and create a trusted community where ticket trading is effortless and secure.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-5 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-full text-sm font-bold shadow-lg">
                  🎨 Modern Design
                </span>
                <span className="px-5 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm font-bold shadow-lg">
                  🔒 Privacy First
                </span>
                <span className="px-5 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-bold shadow-lg">
                  ⚡ Lightning Fast
                </span>
                <span className="px-5 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-bold shadow-lg">
                  🚀 Always Growing
                </span>
              </div>
            </div>

            <div className="animate-on-scroll">
              <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 p-10 rounded-3xl shadow-2xl text-white border border-white border-opacity-20">
                <h3 className="text-3xl font-bold mb-8">What You Can Trade</h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Movie tickets from all major theaters</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Bus and train tickets nationwide</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Concert and event passes</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Integrated payment processing</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Direct buyer-seller messaging</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1 text-yellow-300" />
                    <span className="text-lg">Full profile management dashboard</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center animate-on-scroll">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Join thousands of users trading tickets safely every day. Questions? We're here to help 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="mailto:support@BackUp Ticket.com"
              className="glow-button inline-block px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full font-bold text-xl shadow-2xl hover:shadow-yellow-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Contact Support
            </a>
            <button 
              onClick={() => scrollToSection('hero')}
              className="inline-block px-10 py-5 bg-white bg-opacity-10 backdrop-blur-md text-white rounded-full font-bold text-xl border-2 border-white border-opacity-30 hover:bg-opacity-20 transition-all duration-300"
            >
              Back to Top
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
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">BackUp Ticket</span>
              </div>
              <p className="text-sm text-gray-400">Your trusted ticket trading marketplace</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How It Works</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">About Us</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Tips</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="http://localhost:5173/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                {/* <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li> */}
              </ul>
            </div>
          </div>
          <div className="border-t border-white border-opacity-10 pt-8 text-center">
            <p className="text-sm text-gray-400">&copy; 2025 BackUp Ticket. All rights reserved. Built with ❤️ for ticket traders everywhere.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TicketTradingLanding;