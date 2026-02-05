// App.js - Enhanced Version with Premium Features
import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkTheme, setDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('devboostbyte-theme');
    return savedTheme ? JSON.parse(savedTheme) : true;
  });
  const [hoveredCard, setHoveredCard] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  // Refs for GSAP animations
  const heroRef = useRef(null);
  const logoRef = useRef(null);
  const serviceCardsRef = useRef([]);
  const portfolioItemsRef = useRef([]);
  const aboutRef = useRef(null);
  const contactFormRef = useRef(null);
  const greenGlowRef = useRef(null);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('devboostbyte-theme', JSON.stringify(darkTheme));
    
    if (darkTheme) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
    
    gsap.to('body', {
      duration: 0.5,
      backgroundColor: darkTheme ? '#0a0a0a' : '#ffffff',
      color: darkTheme ? '#ffffff' : '#0a0a0a',
      ease: "power2.inOut"
    });
  }, [darkTheme]);

  useEffect(() => {
    // Custom Cursor Glow Effect
    const cursorGlow = document.createElement('div');
    cursorGlow.className = 'cursor-glow';
    document.body.appendChild(cursorGlow);

    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursorDot);

    const handleMouseMove = (e) => {
      gsap.to(cursorGlow, { 
        x: e.clientX - 15, 
        y: e.clientY - 15, 
        duration: 0.3,
        ease: "power2.out"
      });
      gsap.to(cursorDot, { 
        x: e.clientX - 4, 
        y: e.clientY - 4, 
        duration: 0.1 
      });
    };

    const handleMouseEnter = (e) => {
      cursorGlow.classList.add('hovering');
      gsap.to(cursorDot, { scale: 1.5, duration: 0.3 });
    };

    const handleMouseLeave = (e) => {
      cursorGlow.classList.remove('hovering');
      gsap.to(cursorDot, { scale: 1, duration: 0.3 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .green-card, .service-card, .portfolio-item');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    // IntersectionObserver for section transitions
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    });

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

    // Green glow animation
    if (greenGlowRef.current) {
      gsap.to(greenGlowRef.current, {
        scale: 1.2,
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }

    // Initial animations
    gsap.fromTo(logoRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Hero text reveal animation
    gsap.fromTo('.hero-title span',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        delay: 0.3,
        ease: "power3.out"
      }
    );

    gsap.fromTo('.hero-description',
      { opacity: 0 },
      { opacity: 1, duration: 1, delay: 1, ease: "power3.out" }
    );

    gsap.fromTo('.hero-buttons',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 1.2, ease: "power3.out" }
    );

    // Service cards animation
    serviceCardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          delay: i * 0.1
        }
      );
    });

    // Portfolio items animation
    portfolioItemsRef.current.forEach((item, i) => {
      if (!item) return;
      gsap.fromTo(item,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          delay: i * 0.15
        }
      );
    });

    // Counter animation for statistics
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((stat, index) => {
      const target = parseInt(stat.getAttribute('data-count'));
      gsap.to(stat, {
        innerText: target,
        duration: 2.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 80%",
          toggleActions: "play none none none"
        },
        snap: { innerText: 1 },
        delay: index * 0.2
      });
    });

    // Parallax effect on scroll
    gsap.to('.hero-visual', {
      y: -50,
      ease: "none",
      scrollTrigger: {
        trigger: '.hero',
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Clean up
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
      sectionObserver.disconnect();
      cursorGlow.remove();
      cursorDot.remove();
    };
  }, []);

  const handleCardHover = (index) => {
    setHoveredCard(index);
    const card = serviceCardsRef.current[index];
    if (card) {
      gsap.to(card, {
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  const handleCardLeave = (index) => {
    setHoveredCard(null);
    const card = serviceCardsRef.current[index];
    if (card) {
      gsap.to(card, {
        scale: 1,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Animation for form submission
    const button = e.target.querySelector('button');
    gsap.to(button, {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        // Show success message with green accent
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
          <div class="success-content">
            <span class="success-icon">✓</span>
            <div>
              <h4>Message Sent Successfully!</h4>
              <p>Manish will contact you within 24 hours.</p>
            </div>
          </div>
        `;
        document.body.appendChild(successMessage);
        
        gsap.fromTo(successMessage,
          { opacity: 0, y: -50 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
        );
        
        setTimeout(() => {
          gsap.to(successMessage,
            { opacity: 0, y: -50, duration: 0.5, onComplete: () => successMessage.remove() }
          );
        }, 3000);
        
        setFormData({ name: '', email: '', service: '', message: '' });
      }
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen);
    
    if (!menuOpen) {
      gsap.fromTo('.nav-links a',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.1 }
      );
    }
  };

  const handleButtonHover = (e, isPrimary = true) => {
    gsap.to(e.currentTarget, {
      scale: 1.05,
      duration: 0.2,
      ease: "power2.out"
    });
    
    if (isPrimary) {
      gsap.to(e.currentTarget.querySelector('.btn-glow'), {
        opacity: 1,
        scale: 1.2,
        duration: 0.3
      });
    }
  };

  const handleButtonLeave = (e, isPrimary = true) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.2,
      ease: "power2.out"
    });
    
    if (isPrimary) {
      gsap.to(e.currentTarget.querySelector('.btn-glow'), {
        opacity: 0,
        scale: 1,
        duration: 0.3
      });
    }
  };

  // Magnetic Button Effect (Top SaaS Effect)
  const magneticButton = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const resetMagnetic = (e) => {
    gsap.to(e.currentTarget, { 
      x: 0, 
      y: 0, 
      duration: 0.4,
      ease: "elastic.out(1, 0.3)"
    });
  };

  return (
    <div className={`App ${darkTheme ? 'dark-theme' : 'light-theme'}`}>
      {/* Green Glow Background */}
      <div ref={greenGlowRef} className="green-glow"></div>
      
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" ref={logoRef}>
            <div className="logo-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M7 7L17 17M7 17L17 7" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className="logo-text">
              <h1 className="logo-title">DevBoostByte</h1>
              <span className="logo-subtitle">Digital Excellence</span>
            </div>
          </div>
          
          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => setMenuOpen(false)} className="nav-link">
              <span className="nav-link-text">Home</span>
              <span className="nav-link-glow"></span>
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)} className="nav-link">
              <span className="nav-link-text">Services</span>
              <span className="nav-link-glow"></span>
            </a>
            <a href="#portfolio" onClick={() => setMenuOpen(false)} className="nav-link">
              <span className="nav-link-text">Portfolio</span>
              <span className="nav-link-glow"></span>
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="nav-link">
              <span className="nav-link-text">About</span>
              <span className="nav-link-glow"></span>
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="nav-link">
              <span className="nav-link-text">Contact</span>
              <span className="nav-link-glow"></span>
            </a>
            <button 
              className="theme-toggle green-hover" 
              onClick={toggleTheme}
              aria-label={darkTheme ? "Switch to light theme" : "Switch to dark theme"}
              onMouseEnter={(e) => handleButtonHover(e, false)}
              onMouseLeave={(e) => handleButtonLeave(e, false)}
            >
              {darkTheme ? '☀️' : '🌙'}
              <span className="theme-glow"></span>
            </button>
          </div>
          
          <div className="nav-actions">
            <button 
              className="theme-toggle green-hover mobile" 
              onClick={toggleTheme}
              aria-label={darkTheme ? "Switch to light theme" : "Switch to dark theme"}
            >
              {darkTheme ? '☀️' : '🌙'}
            </button>
            <button 
              className={`menu-toggle ${menuOpen ? 'active' : ''}`} 
              onClick={handleMenuToggle}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content" ref={heroRef}>
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-text">Premium Web Agency</span>
              <span className="badge-glow"></span>
            </div>
            <h1 className="hero-title">
              <span className="title-line title-line-1">Crafting</span>
              <span className="title-line title-line-2">Digital</span>
              <span className="title-line title-line-3 green-text">Masterpieces</span>
            </h1>
            <p className="hero-description">
              We build high-performance websites that combine minimalist design with 
              cutting-edge technology to elevate your digital presence.
            </p>
            <div className="hero-buttons">
              <a 
                href="#portfolio" 
                className="btn-primary green-btn"
                onMouseEnter={(e) => handleButtonHover(e)}
                onMouseLeave={(e) => { handleButtonLeave(e); resetMagnetic(e); }}
                onMouseMove={magneticButton}
              >
                <span>View Our Work</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="btn-glow"></span>
              </a>
              <a 
                href="#contact" 
                className="btn-secondary green-hover"
                onMouseEnter={(e) => handleButtonHover(e, false)}
                onMouseLeave={(e) => handleButtonLeave(e, false)}
              >
                <span>Start Project</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number green-text">50+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number green-text">100%</div>
                <div className="stat-label">Satisfaction</div>
              </div>
              <div className="stat-item">
                <div className="stat-number green-text">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="code-preview green-glow-card">
              <div className="code-window">
                <div className="window-header">
                  <div className="window-dots">
                    <span className="green-dot"></span>
                    <span className="green-dot"></span>
                    <span className="green-dot"></span>
                  </div>
                  <span className="window-title green-text">modern-website.js</span>
                </div>
                <div className="code-content">
                  <pre className="green-code">
{`// Digital Excellence
const solutions = {
  design: "minimalist",
  performance: "optimized",
  experience: "seamless",
  technology: "cutting-edge"
};

// Transform your vision
function createDigitalPresence() {
  return {
    strategy: "custom",
    development: "agile",
    results: "measurable"
  };
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="scroll-indicator green-scroll">
          <span className="scroll-text">Explore</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-header">
          <h2 className="section-title green-border">Our Services</h2>
          <p className="section-description">
            Comprehensive digital solutions tailored to your needs
          </p>
        </div>
        
        <div className="services-grid">
          {[
            { 
              icon: '💻', 
              title: 'Web Development', 
              desc: 'Custom websites built with React, Next.js, and modern frameworks',
              features: ['React/Next.js', 'TypeScript', 'API Integration']
            },
            { 
              icon: '📱', 
              title: 'Responsive Design', 
              desc: 'Mobile-first approach for seamless cross-device experiences',
              features: ['Mobile First', 'Cross-Platform', 'Touch Optimized']
            },
            { 
              icon: '⚡', 
              title: 'Performance', 
              desc: 'Optimized for speed, SEO, and Core Web Vitals excellence',
              features: ['90+ Score', 'Fast Loading', 'SEO Ready']
            },
            { 
              icon: '🛒', 
              title: 'E-commerce', 
              desc: 'Secure online stores with advanced shopping features',
              features: ['Payment Gateway', 'Inventory', 'Analytics']
            },
            { 
              icon: '🔧', 
              title: 'Maintenance', 
              desc: 'Ongoing support, updates, and security monitoring',
              features: ['24/7 Support', 'Security', 'Updates']
            },
            { 
              icon: '🎯', 
              title: 'Strategy', 
              desc: 'Digital transformation and growth strategy consulting',
              features: ['Planning', 'Analytics', 'Optimization']
            }
          ].map((service, index) => (
            <div 
              key={index} 
              className={`service-card green-card ${hoveredCard === index ? 'active' : ''}`}
              ref={el => serviceCardsRef.current[index] = el}
              onMouseEnter={() => handleCardHover(index)}
              onMouseLeave={() => handleCardLeave(index)}
            >
              <div className="service-icon green-icon">{service.icon}</div>
              <h3 className="green-hover-text">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag green-tag">{feature}</span>
                ))}
              </div>
              <div className="service-line green-line"></div>
              <div className="card-glow"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="section-header">
          <h2 className="section-title green-border">Recent Projects</h2>
          <p className="section-description">
            Showcasing excellence in digital craftsmanship
          </p>
        </div>
        
        <div className="portfolio-grid">
          {[
            { 
              type: 'E-commerce', 
              title: 'Luxury Fashion Store', 
              desc: 'High-end e-commerce platform with AR try-on',
              tech: ['React', 'Node.js', 'MongoDB'],
              color: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)'
            },
            { 
              type: 'Corporate', 
              title: 'Tech Solutions Inc', 
              desc: 'Enterprise website with custom CMS integration',
              tech: ['Next.js', 'Sanity', 'Tailwind'],
              color: 'linear-gradient(135deg, #16a34a 0%, #0d7a3a 100%)'
            },
            { 
              type: 'SaaS', 
              title: 'Project Management Tool', 
              desc: 'Scalable SaaS platform with real-time features',
              tech: ['React', 'Socket.io', 'PostgreSQL'],
              color: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
            }
          ].map((project, index) => (
            <div 
              key={index} 
              className="portfolio-item green-card"
              ref={el => portfolioItemsRef.current[index] = el}
              onMouseEnter={(e) => {
                gsap.to(e.currentTarget.querySelector('.portfolio-overlay'), {
                  opacity: 1,
                  duration: 0.3
                });
              }}
              onMouseLeave={(e) => {
                gsap.to(e.currentTarget.querySelector('.portfolio-overlay'), {
                  opacity: 0,
                  duration: 0.3
                });
              }}
            >
              <div 
                className="portfolio-image"
                style={{ background: project.color }}
              >
                <div className="portfolio-overlay green-overlay">
                  <span className="view-project">
                    View Project
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                </div>
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag green-tag">{tech}</span>
                  ))}
                </div>
              </div>
              <div className="portfolio-info">
                <span className="portfolio-type green-badge">{project.type}</span>
                <h3 className="green-hover-text">{project.title}</h3>
                <p className="portfolio-desc">{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-content" ref={aboutRef}>
          <div className="about-text">
            <h2 className="section-title green-border">About DevBoostByte</h2>
            <p className="about-description">
              Founded by <strong className="green-highlight">Manish Verma</strong>, DevBoostByte is a digital agency 
              that believes in the power of minimalist design and robust technology.
            </p>
            <p>
              We specialize in creating websites that are not just visually striking 
              but also technically excellent, ensuring your digital presence is both 
              beautiful and functional.
            </p>
            
            <div className="stats-grid">
              <div className="stat-item green-stat">
                <div className="stat-number green-text" data-count="50">0</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item green-stat">
                <div className="stat-number green-text" data-count="100">0</div>
                <div className="stat-label">Satisfaction</div>
              </div>
              <div className="stat-item green-stat">
                <div className="stat-number green-text" data-count="24">0</div>
                <div className="stat-label">Support</div>
              </div>
              <div className="stat-item green-stat">
                <div className="stat-number green-text" data-count="3">0</div>
                <div className="stat-label">Years</div>
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="owner-card green-card">
              <div className="owner-image">
                <div className="image-placeholder green-avatar">
                  <div className="owner-badge green-badge">
                    <span className="badge-icon">🏆</span>
                  </div>
                </div>
              </div>
              <div className="owner-info">
                <h3 className="green-hover-text">Manish Verma</h3>
                <p className="owner-role green-text">Founder & Lead Developer</p>
                <p className="owner-quote green-border-left">
                  "I believe in creating digital solutions that are as functional 
                  as they are beautiful. Every pixel matters."
                </p>
                <div className="owner-social">
                  <a href="https://www.linkedin.com/in/manishverma2003/" className="social-link green-social">LinkedIn</a>
                  <a href="https://github.com/Manish9350" className="social-link green-social">GitHub</a>
                  <a href="#" className="social-link green-social">Twitter</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="section-header">
          <h2 className="section-title green-border">Start Your Project</h2>
          <p className="section-description">
            Let's create something extraordinary together
          </p>
        </div>
        
        <div className="contact-content">
          <form 
            className="contact-form green-card" 
            onSubmit={handleSubmit}
            ref={contactFormRef}
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="green-input"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="green-input"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="service">Service Needed</label>
              <div className="select-wrapper">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="green-select"
                >
                  <option value="">Select service</option>
                  <option value="web-dev">Web Development</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="redesign">Website Redesign</option>
                  <option value="consulting">Strategy Consulting</option>
                  <option value="other">Other</option>
                </select>
                <svg className="select-arrow green-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Project Details</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us about your project, goals, and timeline..."
                rows="5"
                className="green-textarea"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="btn-primary green-btn submit-btn"
              onMouseEnter={(e) => handleButtonHover(e)}
              onMouseLeave={(e) => { handleButtonLeave(e); resetMagnetic(e); }}
              onMouseMove={magneticButton}
            >
              <span>Send Message</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="btn-glow"></span>
            </button>
          </form>
          
          <div className="contact-info">
            <div className="info-card green-card">
              <h3 className="green-hover-text">Contact Information</h3>
              
              <div className="info-items">
                <div className="info-item green-info">
                  <div className="info-icon green-icon">📍</div>
                  <div className="info-content">
                    <h4>Location</h4>
                    <p>Based in India • Remote Worldwide</p>
                  </div>
                </div>
                
                <div className="info-item green-info">
                  <div className="info-icon green-icon">📧</div>
                  <div className="info-content">
                    <h4>Email</h4>
                    <p className="contact-email green-text">devboostbyte@gmail.com</p>
                  </div>
                </div>
                
                <div className="info-item green-info">
                  <div className="info-icon green-icon">📱</div>
                  <div className="info-content">
                    <h4>Phone</h4>
                    <p>+91 70151-89739</p>
                  </div>
                </div>
                
                <div className="info-item green-info">
                  <div className="info-icon green-icon">⏰</div>
                  <div className="info-content">
                    <h4>Response Time</h4>
                    <p>Within 24 hours .</p>
                  </div>
                </div>
              </div>
              
              <div className="contact-social">
                <h4 className="green-hover-text">Follow Us</h4>
                <div className="social-icons">
                  <a href="https://x.com/DevBoostByte" className="social-icon green-social-icon">𝕏</a>
                  <a href="https://www.linkedin.com/in/manishverma2003/" className="social-icon green-social-icon">in</a>
                  <a href="https://www.instagram.com/devboostbyte/" className="social-icon green-social-icon">📷</a>
                  <a href="https://t.me/DevBoostByte" className="social-icon green-social-icon">⚡</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer green-footer">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-logo">
              <div className="logo-icon small green-logo">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M7 7L17 17M7 17L17 7" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <div>
                <h3 className="green-text">DevBoostByte</h3>
                <p className="footer-subtitle green-subtitle">Digital Excellence Agency</p>
              </div>
            </div>
            
            <p className="footer-tagline">
              Creating exceptional digital experiences through 
              minimalist design and cutting-edge technology.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4 className="green-hover-text">Services</h4>
              <a href="#services" className="footer-link green-link">Web Development</a>
              <a href="#services" className="footer-link green-link">E-commerce</a>
              <a href="#services" className="footer-link green-link">Design</a>
              <a href="#services" className="footer-link green-link">Consulting</a>
            </div>
            
            <div className="link-group">
              <h4 className="green-hover-text">Company</h4>
              <a href="#about" className="footer-link green-link">About</a>
              <a href="#portfolio" className="footer-link green-link">Portfolio</a>
              <a href="#contact" className="footer-link green-link">Contact</a>
              <a href="#process" className="footer-link green-link">Process</a>
            </div>
            
            <div className="link-group">
              <h4 className="green-hover-text">Connect</h4>
              <a href="https://www.linkedin.com/in/manishverma2003/" className="footer-link green-link">LinkedIn</a>
              <a href="https://x.com/DevBoostByte" className="footer-link green-link">Twitter</a>
              <a href="https://github.com/Manish9350" className="footer-link green-link">GitHub</a>
              <a href="https://dribbble.com/DevBoostByte" className="footer-link green-link">Dribbble</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom green-border-top">
          <p>&copy; {new Date().getFullYear()} DevBoostByte. All rights reserved.</p>
          <p className="green-text">Founded by Manish Verma • Crafted with precision</p>
        </div>
      </footer>
    </div>
  );
}

export default App;