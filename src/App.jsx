import { useState, useEffect, useCallback } from 'react';
import './App.css';

// SVG Icons as components
const PhoneIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MessageIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const ArrowRightIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const StarIcon = ({ className, filled }) => (
  <svg className={className} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const PlayIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3"/>
  </svg>
);

const RefreshIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10"/>
    <polyline points="1 20 1 14 7 14"/>
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
  </svg>
);

const MenuIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const CloseIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

const ChartIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6" y1="20" x2="6" y2="14"/>
  </svg>
);

const ZapIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#faq', label: 'FAQ' },
  ];

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container nav-container">
        <a href="#" className="logo" aria-label="SignalDesk Home">
          <ZapIcon className="logo-icon" />
          <span className="logo-text">SignalDesk</span>
        </a>

        <ul className="nav-links desktop-only">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions desktop-only">
          <a href="#login" className="btn btn-ghost">Log in</a>
          <a href="#signup" className="btn btn-primary">Start Free Trial</a>
        </div>

        <button 
          className="mobile-menu-btn mobile-only"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMobileMenuOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-actions">
            <a href="#login" className="btn btn-ghost" onClick={() => setMobileMenuOpen(false)}>Log in</a>
            <a href="#signup" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Start Free Trial</a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-grid"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-badge animate-fade-in-down">
          <span className="badge-dot"></span>
          Trusted by 2,500+ service businesses
        </div>
        
        <h1 className="hero-title animate-fade-in-up">
          Never Miss Another<br />
          <span className="text-gradient">Customer Call</span>
        </h1>
        
        <p className="hero-description animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          SignalDesk automatically recovers missed calls by instantly texting customers, 
          qualifying leads, and booking appointments—so you capture every opportunity, even when you can't answer.
        </p>
        
        <div className="hero-cta animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <a href="#signup" className="btn btn-primary btn-lg">
            Start Your Free 14-Day Trial
            <ArrowRightIcon className="btn-icon" />
          </a>
          <a href="#demo" className="btn btn-secondary btn-lg">
            <PlayIcon className="btn-icon-small" />
            Watch Demo
          </a>
        </div>
        
        <div className="hero-stats animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <div className="stat">
            <span className="stat-value">87%</span>
            <span className="stat-label">Call Recovery Rate</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">$2.4M+</span>
            <span className="stat-label">Revenue Recovered</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-value">45 sec</span>
            <span className="stat-label">Avg Response Time</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Interactive Demo Component - The Mini Product Demo
const InteractiveDemo = () => {
  const [demoState, setDemoState] = useState('idle'); // idle, calling, missed, texting, replying, booked, complete
  const [messages, setMessages] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const runDemo = useCallback(() => {
    setDemoState('calling');
    setMessages([]);
    
    setTimeout(() => setDemoState('missed'), 2000);
    setTimeout(() => {
      setDemoState('texting');
      setMessages(prev => [...prev, { type: 'system', text: 'Missed call detected. Auto-SMS initiated.' }]);
    }, 3500);
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        type: 'outbound', 
        text: "Hi! This is Sarah from Bright Smile Dental. Sorry we missed your call! How can we help you today? Reply BOOK to schedule an appointment." 
      }]);
    }, 4500);
    setTimeout(() => {
      setDemoState('replying');
      setMessages(prev => [...prev, { type: 'inbound', text: 'BOOK' }]);
    }, 6000);
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        type: 'outbound', 
        text: "Great! We have openings tomorrow at 10am or 2pm. Which works better? Reply 1 or 2." 
      }]);
    }, 7000);
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'inbound', text: '2' }]);
    }, 9000);
    setTimeout(() => {
      setDemoState('booked');
      setMessages(prev => [...prev, { 
        type: 'system', 
        text: '✓ Appointment confirmed for tomorrow at 2:00 PM' 
      }]);
      setMessages(prev => [...prev, { 
        type: 'outbound', 
        text: "Perfect! You're booked for tomorrow at 2:00 PM with Dr. Chen. See you then! 🦷" 
      }]);
    }, 10000);
    setTimeout(() => setDemoState('complete'), 11500);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  return (
    <section className="demo-section" id="demo">
      <div className="container">
        <div className="demo-header">
          <span className="section-tag">Live Demo</span>
          <h2>See SignalDesk in Action</h2>
          <p>Watch how a missed call becomes a booked appointment in under 12 seconds</p>
        </div>

        <div className="demo-container">
          {/* Phone Simulation */}
          <div className="phone-mockup">
            <div className="phone-notch">
              <span className="phone-time">{formatTime(currentTime)}</span>
              <div className="phone-status">
                <span className="signal-bars">▂▄▆█</span>
                <span className="battery">🔋</span>
              </div>
            </div>
            
            <div className="phone-header">
              <div className="caller-info">
                <div className={`caller-avatar ${demoState === 'calling' ? 'ringing' : ''}`}>
                  {demoState === 'calling' || demoState === 'missed' ? (
                    <PhoneIcon className="avatar-icon" />
                  ) : (
                    <MessageIcon className="avatar-icon" />
                  )}
                </div>
                <div className="caller-details">
                  <span className="caller-name">
                    {demoState === 'calling' ? 'Incoming Call...' : 
                     demoState === 'missed' ? 'Missed Call' : 'Bright Smile Dental'}
                  </span>
                  <span className="caller-status">
                    {demoState === 'calling' ? '(555) 123-4567' : 
                     demoState === 'missed' ? 'Just now' : 'Business'}
                  </span>
                </div>
              </div>
              {(demoState === 'calling' || demoState === 'missed') && (
                <div className="call-actions">
                  <button className="call-btn decline" aria-label="Decline call">✕</button>
                  <button className="call-btn accept" aria-label="Accept call">✓</button>
                </div>
              )}
            </div>

            <div className="phone-screen">
              <div className="messages-container">
                {messages.length === 0 && demoState === 'idle' && (
                  <div className="empty-state">
                    <MessageIcon className="empty-icon" />
                    <p>Click "Run Demo" to see how SignalDesk handles missed calls</p>
                  </div>
                )}
                
                {messages.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`message ${msg.type} animate-slide-in-right`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {msg.type === 'system' ? (
                      <div className="system-message">{msg.text}</div>
                    ) : (
                      <div className="message-bubble">
                        <p>{msg.text}</p>
                        <span className="message-time">{formatTime(currentTime)}</span>
                      </div>
                    )}
                  </div>
                ))}

                {demoState === 'complete' && (
                  <div className="booking-success animate-fade-in-up">
                    <div className="success-icon">
                      <CheckIcon className="icon" />
                    </div>
                    <h4>Appointment Booked!</h4>
                    <p>Bright Smile Dental • Tomorrow at 2:00 PM</p>
                    <div className="booking-details">
                      <span><CalendarIcon className="small-icon" /> Dec 15, 2024</span>
                      <span><ClockIcon className="small-icon" /> 2:00 PM</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="phone-home-indicator"></div>
          </div>

          {/* Demo Controls */}
          <div className="demo-controls">
            <div className="control-panel">
              <h3>Demo Timeline</h3>
              <div className="timeline">
                {[
                  { state: 'calling', label: 'Call Arrives', icon: PhoneIcon },
                  { state: 'missed', label: 'Call Missed', icon: CloseIcon },
                  { state: 'texting', label: 'Auto-SMS Sent', icon: MessageIcon },
                  { state: 'replying', label: 'Customer Replies', icon: MessageIcon },
                  { state: 'booked', label: 'Appointment Set', icon: CalendarIcon },
                ].map((step, index) => {
                  const StepIcon = step.icon;
                  const isActive = demoState === step.state;
                  const isComplete = ['idle', 'calling', 'missed', 'texting', 'replying', 'booked', 'complete']
                    .indexOf(demoState) > ['idle', 'calling', 'missed', 'texting', 'replying', 'booked'].indexOf(step.state);
                  
                  return (
                    <div 
                      key={step.state} 
                      className={`timeline-item ${isActive ? 'active' : ''} ${isComplete ? 'complete' : ''}`}
                    >
                      <div className="timeline-marker">
                        <StepIcon className="marker-icon" />
                        {isComplete && <CheckIcon className="check-icon" />}
                      </div>
                      <span className="timeline-label">{step.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="demo-actions">
                <button 
                  className={`btn btn-primary btn-full ${demoState !== 'idle' && demoState !== 'complete' ? 'running' : ''}`}
                  onClick={runDemo}
                  disabled={demoState !== 'idle' && demoState !== 'complete'}
                  aria-label={demoState !== 'idle' && demoState !== 'complete' ? 'Demo in progress' : 'Run demo'}
                >
                  {demoState !== 'idle' && demoState !== 'complete' ? (
                    <>
                      <span className="spinner"></span>
                      Running Demo...
                    </>
                  ) : (
                    <>
                      <PlayIcon className="btn-icon-small" />
                      {demoState === 'complete' ? 'Run Again' : 'Run Demo'}
                    </>
                  )}
                </button>
                
                {demoState === 'complete' && (
                  <button 
                    className="btn btn-ghost btn-full"
                    onClick={() => { setDemoState('idle'); setMessages([]); }}
                  >
                    <RefreshIcon className="btn-icon-small" />
                    Reset
                  </button>
                )}
              </div>

              <div className="demo-stats">
                <div className="demo-stat">
                  <span className="demo-stat-value">11.5s</span>
                  <span className="demo-stat-label">Total Time</span>
                </div>
                <div className="demo-stat">
                  <span className="demo-stat-value">100%</span>
                  <span className="demo-stat-label">Automated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Features Section
const FeaturesSection = () => {
  const features = [
    {
      icon: ZapIcon,
      title: 'Instant Response',
      description: 'Auto-reply within 45 seconds of a missed call. Speed matters—78% of callers hang up after voicemail.',
    },
    {
      icon: MessageIcon,
      title: 'Smart Qualification',
      description: 'AI-powered conversations that understand intent, collect details, and prioritize high-value leads.',
    },
    {
      icon: CalendarIcon,
      title: 'Auto Scheduling',
      description: 'Book appointments directly through SMS. Syncs with Google Calendar, Calendly, and 20+ tools.',
    },
    {
      icon: ChartIcon,
      title: 'Analytics Dashboard',
      description: 'Track recovery rates, revenue captured, response times, and customer satisfaction in real-time.',
    },
    {
      icon: ShieldIcon,
      title: 'Spam Protection',
      description: 'Intelligent filtering blocks robocalls and spam while ensuring real customers always get through.',
    },
    {
      icon: ClockIcon,
      title: '24/7 Availability',
      description: 'Your business never sleeps. Capture leads nights, weekends, and holidays without hiring extra staff.',
    },
  ];

  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Features</span>
          <h2>Everything You Need to Capture Every Lead</h2>
          <p>Powerful automation that feels personal. Built for service businesses that live and die by their phone.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title} 
                className="feature-card animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="feature-icon">
                  <Icon className="icon" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// How It Works Section
const HowItWorksSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Call Comes In',
      description: 'Customer tries to reach you during busy hours, lunch break, or after close.',
      visual: 'incoming',
    },
    {
      number: '02',
      title: 'SignalDesk Detects Miss',
      description: 'Our system recognizes the missed call and triggers your custom workflow instantly.',
      visual: 'detect',
    },
    {
      number: '03',
      title: 'Automated SMS Sent',
      description: 'Personalized text message goes out acknowledging the miss and offering help.',
      visual: 'message',
    },
    {
      number: '04',
      title: 'Conversation & Booking',
      description: 'AI qualifies the lead and books appointments based on your availability.',
      visual: 'book',
    },
  ];

  return (
    <section className="how-it-works" id="how-it-works">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">How It Works</span>
          <h2>From Missed Call to Booked Appointment in 4 Steps</h2>
          <p>Simple setup, powerful results. Get started in minutes, not months.</p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className={`step ${index % 2 === 0 ? 'step-left' : 'step-right'} animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              <div className="step-connector"></div>
            </div>
          ))}
        </div>

        <div className="how-it-works-cta">
          <a href="#signup" className="btn btn-primary btn-lg">
            Get Started in 5 Minutes
            <ArrowRightIcon className="btn-icon" />
          </a>
        </div>
      </div>
    </section>
  );
};

// Dashboard Preview Section
const DashboardPreviewSection = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const dashboardData = {
    overview: {
      metrics: [
        { label: 'Calls Recovered', value: '847', change: '+23%', positive: true },
        { label: 'Appointments Booked', value: '312', change: '+18%', positive: true },
        { label: 'Revenue Captured', value: '$47,280', change: '+31%', positive: true },
        { label: 'Avg Response Time', value: '43s', change: '-12%', positive: true },
      ],
    },
    recent: {
      calls: [
        { name: 'Sarah Johnson', business: 'Bright Smile Dental', status: 'Booked', time: '2 min ago', value: '$250' },
        { name: 'Mike Chen', business: 'Elite Auto Repair', status: 'Qualified', time: '8 min ago', value: '$180' },
        { name: 'Emma Wilson', business: 'Serenity Spa', status: 'Booked', time: '15 min ago', value: '$120' },
        { name: 'David Brown', business: 'Prime Plumbing', status: 'Follow-up', time: '22 min ago', value: '$350' },
      ],
    },
  };

  return (
    <section className="dashboard-preview">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Dashboard</span>
          <h2>Your Command Center for Customer Recovery</h2>
          <p>Real-time insights into every missed call, conversation, and booking—all in one place.</p>
        </div>

        <div className="dashboard-mockup animate-fade-in-up">
          <div className="dashboard-sidebar">
            <div className="sidebar-header">
              <ZapIcon className="sidebar-logo" />
              <span>SignalDesk</span>
            </div>
            <nav className="sidebar-nav">
              {[
                { id: 'overview', label: 'Overview', icon: ChartIcon },
                { id: 'recent', label: 'Recent Activity', icon: ClockIcon },
                { id: 'analytics', label: 'Analytics', icon: ChartIcon },
                { id: 'settings', label: 'Settings', icon: ShieldIcon },
              ].map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(item.id)}
                    aria-pressed={activeTab === item.id}
                  >
                    <ItemIcon className="item-icon" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="dashboard-main">
            <div className="dashboard-header">
              <h3>
                {activeTab === 'overview' && 'Overview'}
                {activeTab === 'recent' && 'Recent Activity'}
                {activeTab === 'analytics' && 'Analytics'}
                {activeTab === 'settings' && 'Settings'}
              </h3>
              <div className="dashboard-user">
                <div className="user-avatar">JD</div>
                <span>John's Business</span>
              </div>
            </div>

            <div className="dashboard-content">
              {activeTab === 'overview' && (
                <div className="metrics-grid">
                  {dashboardData.overview.metrics.map((metric, index) => (
                    <div key={metric.label} className="metric-card">
                      <span className="metric-label">{metric.label}</span>
                      <span className="metric-value">{metric.value}</span>
                      <span className={`metric-change ${metric.positive ? 'positive' : 'negative'}`}>
                        {metric.change}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'recent' && (
                <div className="activity-list">
                  {dashboardData.recent.calls.map((call, index) => (
                    <div key={index} className="activity-item">
                      <div className="activity-avatar">{call.name.charAt(0)}</div>
                      <div className="activity-info">
                        <span className="activity-name">{call.name}</span>
                        <span className="activity-business">{call.business}</span>
                      </div>
                      <div className="activity-meta">
                        <span className={`status-badge status-${call.status.toLowerCase().replace('-', '')}`}>
                          {call.status}
                        </span>
                        <span className="activity-value">{call.value}</span>
                        <span className="activity-time">{call.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {(activeTab === 'analytics' || activeTab === 'settings') && (
                <div className="placeholder-content">
                  <ChartIcon className="placeholder-icon" />
                  <p>Select Overview or Recent Activity to see the interactive demo</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "We were losing about 20 calls a week. SignalDesk recovered 85% of them in the first month. That's an extra $12,000 in revenue we would've left on the table.",
      author: "Maria Rodriguez",
      role: "Owner, Rodriguez Plumbing",
      rating: 5,
      metric: "$12K recovered",
    },
    {
      quote: "I used to panic every time I saw a missed call notification. Now I sleep easy knowing SignalDesk is handling it. Best $99/month I spend.",
      author: "James Park",
      role: "Founder, Park Dental Group",
      rating: 5,
      metric: "Peace of mind",
    },
    {
      quote: "The auto-scheduling feature alone is worth it. We book 40+ appointments a month without lifting a finger. It's like having a 24/7 receptionist.",
      author: "Amanda Foster",
      role: "Director, Foster Law Firm",
      rating: 5,
      metric: "40+ bookings/mo",
    },
  ];

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2>Loved by Service Businesses Everywhere</h2>
          <p>Join 2,500+ companies that trust SignalDesk to capture every opportunity.</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.author} 
              className="testimonial-card animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="testimonial-rating">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="star" filled={i < testimonial.rating} />
                ))}
              </div>
              <blockquote>"{testimonial.quote}"</blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="author-info">
                  <span className="author-name">{testimonial.author}</span>
                  <span className="author-role">{testimonial.role}</span>
                </div>
              </div>
              <div className="testimonial-metric">
                <span className="metric-highlight">{testimonial.metric}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="trust-badges">
          <div className="trust-badge">
            <span className="badge-number">2,500+</span>
            <span className="badge-label">Active Businesses</span>
          </div>
          <div className="trust-badge">
            <span className="badge-number">4.9/5</span>
            <span className="badge-label">Average Rating</span>
          </div>
          <div className="trust-badge">
            <span className="badge-number">98%</span>
            <span className="badge-label">Customer Retention</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// Pricing Section with Toggle
const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for solo practitioners and small teams',
      monthlyPrice: 49,
      yearlyPrice: 39,
      features: [
        'Up to 100 recovered calls/month',
        'Basic SMS automation',
        'Email support',
        '1 team member',
        'Basic analytics',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Professional',
      description: 'For growing businesses that need more power',
      monthlyPrice: 99,
      yearlyPrice: 79,
      features: [
        'Unlimited recovered calls',
        'Advanced AI qualification',
        'Priority support + phone',
        'Up to 5 team members',
        'Full analytics dashboard',
        'Calendar integrations',
        'Custom workflows',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'For multi-location businesses and agencies',
      monthlyPrice: 249,
      yearlyPrice: 199,
      features: [
        'Everything in Professional',
        'Unlimited team members',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options',
        'SLA guarantee',
        'Advanced reporting',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Pricing</span>
          <h2>Simple, Transparent Pricing</h2>
          <p>Start free. Upgrade as you grow. No hidden fees, ever.</p>
        </div>

        <div className="pricing-toggle">
          <span className={`toggle-label ${billingCycle === 'monthly' ? 'active' : ''}`}>Monthly</span>
          <button 
            className="toggle-switch"
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            aria-pressed={billingCycle === 'yearly'}
            aria-label="Toggle billing cycle"
          >
            <span className="toggle-slider"></span>
          </button>
          <span className={`toggle-label ${billingCycle === 'yearly' ? 'active' : ''}`}>
            Yearly
            <span className="save-badge">Save 20%</span>
          </span>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div 
              key={plan.name} 
              className={`pricing-card ${plan.popular ? 'popular' : ''} animate-fade-in-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && <span className="popular-badge">Most Popular</span>}
              <div className="pricing-header">
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              <div className="pricing-price">
                <span className="currency">$</span>
                <span className="amount">
                  {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="period">/{billingCycle === 'monthly' ? 'mo' : 'mo billed yearly'}</span>
              </div>
              <ul className="pricing-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon className="feature-check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a 
                href="#signup" 
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} btn-full`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="pricing-guarantee">
          <ShieldIcon className="guarantee-icon" />
          <div className="guarantee-text">
            <strong>14-day free trial</strong> — No credit card required. Cancel anytime.
          </div>
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How quickly does SignalDesk respond to missed calls?',
      answer: 'Typically within 45 seconds. Our system detects a missed call immediately and triggers your automated workflow. Most customers receive the first SMS within 30-60 seconds of the call ending.',
    },
    {
      question: 'Can I customize the messages that get sent?',
      answer: 'Absolutely. You have full control over message templates, timing, and conversation flows. Set up different responses for different scenarios, business hours, or even specific team members.',
    },
    {
      question: 'What happens if a customer needs human assistance?',
      answer: 'SignalDesk intelligently routes complex queries to your team via notifications. You can set rules for immediate alerts (like large job requests) or batch notifications for standard inquiries.',
    },
    {
      question: 'Does this work with my existing phone system?',
      answer: 'Yes! SignalDesk integrates with most VoIP providers, landlines (via forwarding), and mobile numbers. We also offer native integrations with RingCentral, Grasshopper, Nextiva, and more.',
    },
    {
      question: 'How does the appointment booking work?',
      answer: "Connect your calendar (Google, Outlook, Calendly, etc.) and SignalDesk will show real-time availability to customers. Once they select a time, it's instantly booked and synced across all your tools.",
    },
    {
      question: 'Is there a long-term contract?',
      answer: "Nope. All plans are month-to-month with no commitment. Try it risk-free for 14 days, and if it's not for you, cancel with one click. No questions asked.",
    },
  ];

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about SignalDesk. Can't find what you're looking for? Reach out to our team.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${openIndex === index ? 'open' : ''} animate-fade-in-up`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button 
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </button>
              <div 
                id={`faq-answer-${index}`}
                className="faq-answer"
                role="region"
                aria-hidden={openIndex !== index}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h2>Ready to Stop Missing Opportunities?</h2>
          <p>Join 2,500+ service businesses capturing every call, every time.</p>
          <div className="cta-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              aria-label="Email address"
              className="cta-input"
            />
            <a href="#signup" className="btn btn-primary btn-lg">
              Start Free Trial
              <ArrowRightIcon className="btn-icon" />
            </a>
          </div>
          <p className="cta-note">14-day free trial • No credit card required • Cancel anytime</p>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Integrations', href: '#integrations' },
      { label: 'Changelog', href: '#changelog' },
    ],
    company: [
      { label: 'About', href: '#about' },
      { label: 'Blog', href: '#blog' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' },
    ],
    resources: [
      { label: 'Documentation', href: '#docs' },
      { label: 'Help Center', href: '#help' },
      { label: 'API Reference', href: '#api' },
      { label: 'Status', href: '#status' },
    ],
    legal: [
      { label: 'Privacy', href: '#privacy' },
      { label: 'Terms', href: '#terms' },
      { label: 'Security', href: '#security' },
    ],
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              <ZapIcon className="logo-icon" />
              <span className="logo-text">SignalDesk</span>
            </a>
            <p>The smart way to recover missed calls and book more appointments.</p>
            <div className="social-links">
              <a href="#twitter" aria-label="Twitter">𝕏</a>
              <a href="#linkedin" aria-label="LinkedIn">in</a>
              <a href="#facebook" aria-label="Facebook">f</a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              <ul>
                {footerLinks.product.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                {footerLinks.resources.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="footer-column">
              <h4>Legal</h4>
              <ul>
                {footerLinks.legal.map((link) => (
                  <li key={link.label}><a href={link.href}>{link.label}</a></li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} SignalDesk, Inc. All rights reserved.</p>
          <p>Made with care for service businesses everywhere.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  return (
    <div className="app">
      <Navigation />
      <main>
        <HeroSection />
        <InteractiveDemo />
        <FeaturesSection />
        <HowItWorksSection />
        <DashboardPreviewSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
