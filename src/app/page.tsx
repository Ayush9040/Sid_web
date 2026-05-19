"use client";

import { useState } from "react";
import Calculator from "./components/Calculator";
import ApplyForm from "./components/ApplyForm";
import WhatsAppWidget from "./components/WhatsAppWidget";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqData = [
    {
      question: "What is the minimum qualification required to become an LIC agent?",
      answer: "The minimum qualification required is 10th or 12th pass (depending on rural or urban classification) from a recognized education board. You must also be at least 18 years old."
    },
    {
      question: "Can I do this job part-time or along with my studies/current job?",
      answer: "Yes, absolutely! LIC agency offers completely flexible working hours. It is an excellent fit for college students, housewives, salaried employees looking for a second source of income, or retired individuals who want to work at their own pace."
    },
    {
      question: "How difficult is the IRDAI license exam?",
      answer: "The IRDAI exam consists of 50 multiple-choice questions on basic insurance concepts. Under the personal coaching and training sessions provided by DO Siddharth, we maintain a 98% pass rate. We provide exhaustive practice papers, study guides, and mock tests to guarantee your success."
    },
    {
      question: "How long does the entire joining process take?",
      answer: "Typically, the whole process takes about 7 to 10 days. This includes submitting your online application form, a quick personal interview with DO Siddharth, 25 hours of online preparation training, clearing the IRDAI exam, and receiving your official LIC agent code."
    },
    {
      question: "What is the fee structure for getting licensed?",
      answer: "The registration fee is extremely nominal. There is a registration fee of ₹150, training cost of ₹150, and IRDAI online exam fee of ₹502 (paid directly to the exam portal). Total initial setup cost is less than ₹1,000, and there are no hidden capital requirements."
    },
    {
      question: "How is the commission calculated? Do I get a fixed salary?",
      answer: "LIC agents operate as professional consultants and do not get a fixed base salary. Instead, they earn high commissions. You receive up to 35% of the premium collected in the first year, plus a lifetime renewal commission of 5% every time the client pays their subsequent yearly premium. Active agents earn significantly more than typical corporate salaried professionals!"
    }
  ];

  const handleScrollTo = (e: React.MouseEvent, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      const headerOffset = 110;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + (window.scrollY || window.pageYOffset) - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  const handleApplyClick = (e: React.MouseEvent) => {
    handleScrollTo(e, "apply-section");
  };

  return (
    <div className="landing-page">
      {/* 1. Sleek Glassmorphic Header */}
      <header className="main-header glass-card">
        <div className="header-container">
          <a href="#" className="brand-logo">
            <span className="logo-lic">LIC</span>
            <span className="logo-divider">|</span>
            <span className="logo-name">DO Siddharth Agency</span>
          </a>

          <button 
            className="mobile-toggle" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`bar ${mobileMenuOpen ? "open" : ""}`}></div>
            <div className={`bar ${mobileMenuOpen ? "open" : ""}`}></div>
            <div className={`bar ${mobileMenuOpen ? "open" : ""}`}></div>
          </button>

          <nav className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
            <a href="#benefits" onClick={(e) => handleScrollTo(e, "benefits")}>Benefits</a>
            <a href="#calculator" onClick={(e) => handleScrollTo(e, "calculator")}>Earnings</a>
            <a href="#mentor" onClick={(e) => handleScrollTo(e, "mentor")}>Mentorship</a>
            <a href="#timeline" onClick={(e) => handleScrollTo(e, "timeline")}>Process</a>
            <a href="#faqs" onClick={(e) => handleScrollTo(e, "faqs")}>FAQs</a>
            <a href="#apply-section" onClick={handleApplyClick} className="btn-nav-apply">Apply Now</a>
          </nav>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="hero-section section-dark">
        {/* Animated background particles effect */}
        <div className="hero-bg-shapes">
          <div className="shape circle-1"></div>
          <div className="shape circle-2"></div>
        </div>

        <div className="container grid-2">
          <div className="hero-content">
            <div className="hero-badge animate-float">
              🏆 Official LIC India Agency Builder
            </div>
            <h1>
              Build Your Own <span className="highlight-gold-text">High-Earning Business</span> With Zero Investment
            </h1>
            <p className="hero-desc">
              Become a Licensed Life Insurance Agent under the elite mentorship of **Siddharth (LIC Development Officer)**. Secure your financial freedom, earn unlimited commissions, and enjoy a lifetime passive royalty income.
            </p>
            <div className="hero-ctas">
              <a href="#apply-section" onClick={handleApplyClick} className="btn btn-primary">
                Become LIC Agent
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="https://wa.me/919389146867?text=Hi%20Siddharth%20sir%2C%20I%20am%20interested%20in%20joining%20LIC%20as%20an%20Agent.%20Please%20guide%20me!" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                Chat with DO
              </a>
            </div>
            
            {/* Trust Badges */}
            <div className="hero-trust">
              <div className="trust-item">
                <span className="trust-number">35%</span>
                <span className="trust-label">Max First Yr Commission</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">500+</span>
                <span className="trust-label">Agents Guided</span>
              </div>
              <div className="trust-item">
                <span className="trust-number">100%</span>
                <span className="trust-label">Exam Prep Guarantee</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-card-decoration animate-float">
              <div className="card-badge-top">📈 Commission Compounding</div>
              <div className="card-desc">Earn continuous passive income on lifetime renewals.</div>
            </div>
            <div className="hero-visual-box">
              {/* Premium abstract illustrative illustration representation */}
              <div className="visual-graphic">
                <svg viewBox="0 0 400 400" className="visual-svg" width="100%" height="100%">
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: "#cca43b", stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: "#0f2942", stopOpacity: 1 }} />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: "#00b4d8", stopOpacity: 0.8 }} />
                      <stop offset="100%" style={{ stopColor: "#0f2942", stopOpacity: 0.1 }} />
                    </linearGradient>
                  </defs>
                  <circle cx="200" cy="200" r="160" fill="url(#grad2)" />
                  <circle cx="200" cy="200" r="120" stroke="url(#grad1)" strokeWidth="6" strokeDasharray="10 5" fill="none" />
                  <path d="M 120 280 L 170 200 L 220 250 L 300 130" stroke="#cca43b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="300" cy="130" r="15" fill="#cca43b" />
                  <text x="200" y="360" fill="white" fontSize="16" fontWeight="bold" textAnchor="middle">YOUR EARNINGS PATHWAY</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Career Benefits Grid */}
      <section id="benefits" className="section benefits-section section-light">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title section-title-light">Why Become an LIC Agent?</h2>
            <p className="section-subtitle">Discover the unparalleled benefits, prestige, and growth opportunities of representing the largest and most trusted life insurer in India.</p>
          </div>

          <div className="grid-3">
            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">💰</div>
              <h3>Unlimited Income Potential</h3>
              <p>No caps, no ceilings! Your income is directly proportional to your effort. Earn high payouts, lucrative cash rewards, and performance bonuses.</p>
            </div>

            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">🔄</div>
              <h3>Lifetime Royalty/Passive Income</h3>
              <p>Get paid for generations! Earn renewal commissions every single time your clients renew their policies, ensuring a true compounding passive income flow.</p>
            </div>

            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">🕒</div>
              <h3>Flexible Working Hours</h3>
              <p>Be your own boss. Work full-time or part-time. Set your own targets, hours, and workspace to enjoy premium work-life balance.</p>
            </div>

            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">✈️</div>
              <h3>Elite Clubs & Foreign Trips</h3>
              <p>Qualify for elite agent organizations like MDRT (Million Dollar Round Table) and get fully sponsored international travel to destinations like the US, Europe, and Asia.</p>
            </div>

            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">🛡️</div>
              <h3>Government-Backed Security</h3>
              <p>Represent LIC of India—a highly prestigious, state-owned institution with over 65 years of flawless legacy and unmatched public trust.</p>
            </div>

            <div className="benefit-card glass-card-light">
              <div className="benefit-icon">🚗</div>
              <h3>Interest-Free Car & Home Loans</h3>
              <p>High-performing agents receive incredible corporate fringe benefits, including interest-free car loans, subsidized housing loans, and office maintenance allowances.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Income Calculator */}
      <section id="calculator" className="section calculator-section section-light" style={{ backgroundColor: "#f1f5f9" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title section-title-light">Calculate Your Growth</h2>
            <p className="section-subtitle">Use the slider tool below to estimate your potential first-year earnings and see how your passive royalty commission builds up over 5 years.</p>
          </div>
          <Calculator />
        </div>
      </section>

      {/* 5. Meet the DO (Siddharth) Section */}
      <section id="mentor" className="section mentor-section section-dark">
        <div className="container">
          <div className="grid-2">
            <div className="mentor-image-panel">
              <div className="mentor-photo-border animate-float">
                <img 
                  src="/siddharth.jpg" 
                  alt="Siddharth - LIC Development Officer" 
                  className="mentor-pic-img"
                  onError={(e) => {
                    // Fallback to stylized SVG if image fails to load
                    e.currentTarget.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><circle cx='50' cy='50' r='40' fill='%23cca43b'/><text x='50' y='55' fill='white' font-weight='bold' font-size='20' text-anchor='middle'>Siddharth</text></svg>";
                  }}
                />
                <div className="mentor-tag">Direct Mentor</div>
              </div>
            </div>
            
            <div className="mentor-details-panel">
              <div className="mentor-badge">EXPERT GUIDANCE</div>
              <h2>Mentorship by DO Siddharth</h2>
              <h3 className="mentor-sub">Development Officer, LIC of India</h3>
              
              <p className="mentor-bio">
                As a Development Officer in LIC India, Siddharth's primary mission is to recruit, train, and build the next generation of financial leaders. When you join our agency, you do not just get a license—you secure dedicated, one-on-one coaching to guarantee your commercial success.
              </p>

              <div className="mentorship-bullets">
                <div className="bullet-row">
                  <span className="bullet-icon">✓</span>
                  <div>
                    <strong>Exhaustive Exam Preparation:</strong> Full 25-hour training syllabus coverage with simulated practice papers to guarantee you clear the IRDAI license exam on the first attempt.
                  </div>
                </div>
                <div className="bullet-row">
                  <span className="bullet-icon">✓</span>
                  <div>
                    <strong>Digital Lead-Generation:</strong> Learn how to find premium high-value clients online using modern social media and digital marketing frameworks—no cold-calling!
                  </div>
                </div>
                <div className="bullet-row">
                  <span className="bullet-icon">✓</span>
                  <div>
                    <strong>Fast-Track Promotion Path:</strong> Exceptional agents will be fast-tracked for permanent, high-salaried development roles inside LIC corporate structure.
                  </div>
                </div>
              </div>

              <div className="mentor-signature">
                <span className="sig-text">Join my team and let's compound wealth together.</span>
                <a href="#apply-section" onClick={handleApplyClick} className="btn btn-primary mentor-cta">
                  Start Under Siddharth
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Eligible Candidate Profiles */}
      <section className="section eligible-section section-light">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title section-title-light">Who Can Join LIC?</h2>
            <p className="section-subtitle">An LIC agency is a perfect match for anyone seeking high earning potential, flexible working hours, and social respect.</p>
          </div>

          <div className="grid-4">
            <div className="profile-card">
              <div className="profile-emoji font-bold text-center" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎓</div>
              <h4 className="text-center">College Students</h4>
              <p className="text-center" style={{ fontSize: "0.95rem" }}>Earn attractive pocket money, build professional networking circles, and acquire high-value sales skills early in your career.</p>
            </div>

            <div className="profile-card">
              <div className="profile-emoji font-bold text-center" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>👩</div>
              <h4 className="text-center">Housewives</h4>
              <p className="text-center" style={{ fontSize: "0.95rem" }}>Achieve financial independence and run your own independent finance consultancy while comfortably managing your household duties.</p>
            </div>

            <div className="profile-card">
              <div className="profile-emoji font-bold text-center" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>👴</div>
              <h4 className="text-center">Retired Professionals</h4>
              <p className="text-center" style={{ fontSize: "0.95rem" }}>Enjoy an active, respected social life post-retirement, secure stable monthly passive earnings, and work completely at your own pace.</p>
            </div>

            <div className="profile-card">
              <div className="profile-emoji font-bold text-center" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>💼</div>
              <h4 className="text-center">Business Owners</h4>
              <p className="text-center" style={{ fontSize: "0.95rem" }}>Cross-sell high-value LIC retirement and savings policies to your existing client base to add an extremely lucrative vertical to your business.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Recruitment Roadmap Timeline */}
      <section id="timeline" className="section timeline-section section-light" style={{ backgroundColor: "#f8fafc" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title section-title-light">How to Join? (4-Step Process)</h2>
            <p className="section-subtitle">Becoming a licensed financial consultant under DO Siddharth is a highly structured, simple, and transparent process.</p>
          </div>

          <div className="roadmap-timeline">
            <div className="timeline-step">
              <div className="step-number">01</div>
              <div className="step-content">
                <h4>Submit Online Application</h4>
                <p>Fill out the registration form below. Our agency coordinator will immediately capture your details and reach out within 24 hours.</p>
              </div>
            </div>

            <div className="timeline-step">
              <div className="step-number">02</div>
              <div className="step-content">
                <h4>Brief Personal Interview</h4>
                <p>Attend a short telephonic or video interview with DO Siddharth to discuss your professional background, career aspirations, and clear any initial doubts.</p>
              </div>
            </div>

            <div className="timeline-step">
              <div className="step-number">03</div>
              <div className="step-content">
                <h4>IRDAI Training & Mock Tests</h4>
                <p>Get access to our 25-hour specialized online training. Complete interactive practice papers to guarantee you clear the IRDAI online certification exam.</p>
              </div>
            </div>

            <div className="timeline-step">
              <div className="step-number">04</div>
              <div className="step-content">
                <h4>Get Licensed & Start Earning</h4>
                <p>Receive your official, permanent LIC Agent license code, secure direct client-leads support, and start earning massive commissions on your very first day!</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Lead Capture Section */}
      <section id="apply-section" className="section apply-section section-light">
        <div className="container" style={{ maxWidth: "800px" }}>
          <div className="text-center">
            <h2 className="section-title section-title-light">Start Your Elite Journey Now</h2>
            <p className="section-subtitle">Fill in the secure application form below. Your registration details will be instantly dispatched to DO Siddharth.</p>
          </div>
          <ApplyForm />
        </div>
      </section>

      {/* 9. Interactive FAQ Section */}
      <section id="faqs" className="section faq-section section-light" style={{ backgroundColor: "#f1f5f9" }}>
        <div className="container" style={{ maxWidth: "850px" }}>
          <div className="text-center">
            <h2 className="section-title section-title-light">Frequently Asked Questions</h2>
            <p className="section-subtitle">Clear all your queries about the joining process, exam curriculum, commission payouts, and agent pathways.</p>
          </div>

          <div className="accordion-wrapper">
            {faqData.map((faq, index) => (
              <div 
                key={index} 
                className={`accordion-item ${activeFaq === index ? "active" : ""}`}
                onClick={() => toggleFaq(index)}
              >
                <div className="accordion-question-row">
                  <h4>{faq.question}</h4>
                  <span className="accordion-icon">{activeFaq === index ? "−" : "+"}</span>
                </div>
                <div className={`accordion-answer ${activeFaq === index ? "open" : ""}`}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Creative rich Footer */}
      <footer className="footer-section">
        <div className="container">
          <div className="footer-top">
            <div className="footer-info-column">
              <h3>Life Insurance Corporation of India</h3>
              <p className="footer-lic-desc">
                LIC is India's leading state-owned insurance group and investment corporation. With over 65 years of service, LIC continues to play a pivotal role in backing India's national development and financial planning.
              </p>
              <div className="footer-contact">
                <p><strong>Direct Coordinator:</strong> DO Siddharth</p>
                <p><strong>Hotline Support:</strong> +91 93891 46867</p>
                <p><strong>Email Contacts:</strong> sid@gmail.com</p>
              </div>
            </div>

            <div className="footer-links-column">
              <h4>Quick Navigation</h4>
              <a href="#benefits" onClick={(e) => handleScrollTo(e, "benefits")}>Agent Benefits</a>
              <a href="#calculator" onClick={(e) => handleScrollTo(e, "calculator")}>Earnings Calculator</a>
              <a href="#mentor" onClick={(e) => handleScrollTo(e, "mentor")}>Siddharth Mentorship</a>
              <a href="#timeline" onClick={(e) => handleScrollTo(e, "timeline")}>4-Step Joining Process</a>
              <a href="#faqs" onClick={(e) => handleScrollTo(e, "faqs")}>Frequently Asked Questions</a>
              <a href="#apply-section" onClick={(e) => handleScrollTo(e, "apply-section")}>Online Application Form</a>
            </div>

            <div className="footer-seo-column">
              <h4>Career Indexing & SEO Pathways</h4>
              <p className="seo-text">
                Joining LIC as an agent under Development Officer Siddharth's agency is one of the highest-paying insurance career options in India. This portal serves candidates looking for part-time student careers, housewives work-from-home finance jobs, retired officer active income, and licensed financial advisory roles under IRDAI regulations. Secure your financial future in Life Insurance selling today.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="copyright-text">
              &copy; 2026 LIC Agent Recruitment Portal - DO Siddharth Team. All rights reserved.
            </p>
            <p className="disclaimer-text">
              Disclaimer: This is a professional recruitment portal managed by LIC Development Officer Siddharth. Life Insurance is a subject matter of solicitation. All commission earnings and rewards are subject to standard IRDAI guidelines and active business procurement.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating widgets */}
      <WhatsAppWidget />
      
      {/* Floating Bottom Apply bar for mobile conversion */}
      <div className="mobile-floating-bar glass-card">
        <div className="mobile-bar-content">
          <div className="bar-info">
            <span className="bar-title">Become an LIC Agent</span>
            <span className="bar-sub">Direct Coaching by Siddharth</span>
          </div>
          <a href="#apply-section" onClick={handleApplyClick} className="btn btn-primary btn-mobile-bar">
            Apply Now
          </a>
        </div>
      </div>

      <style jsx global>{`
        /* Global CSS Overrides & Reset */
        body {
          background-color: var(--white);
          font-family: var(--font-sans);
        }

        .landing-page {
          overflow-x: hidden;
        }

        /* Highlight gold styling */
        .highlight-gold-text {
          background: var(--gold-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
        }

        /* 1. Header Styling */
        .main-header {
          position: fixed;
          top: 15px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 30px);
          max-width: 1200px;
          z-index: 999;
          padding: 0.75rem 2rem;
          transition: all var(--transition-normal);
          background: rgba(11, 26, 46, 0.85);
          border-color: rgba(255, 255, 255, 0.08);
          color: white;
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 800;
          font-size: 1.15rem;
          font-family: var(--font-heading);
          color: var(--white);
        }

        .logo-lic {
          color: var(--gold-light);
          letter-spacing: 0.5px;
        }

        .logo-divider {
          color: rgba(255, 255, 255, 0.3);
        }

        .logo-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--slate-100);
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .nav-menu a {
          color: var(--slate-200);
          transition: var(--transition-fast);
          padding: 6px 0;
          position: relative;
        }

        .nav-menu a:hover {
          color: var(--gold-light);
        }

        .btn-nav-apply {
          background: var(--gold-gradient);
          color: var(--primary-navy) !important;
          padding: 8px 18px !important;
          border-radius: 50px;
          font-weight: 700;
          font-family: var(--font-heading);
          box-shadow: var(--shadow-sm);
        }

        .btn-nav-apply:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-gold);
          background: linear-gradient(135deg, white 0%, var(--gold-light) 100%);
        }

        /* 2. Hero Section */
        .hero-section {
          padding: 10rem 1.5rem 6.5rem 1.5rem;
          position: relative;
        }

        .hero-bg-shapes {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 1;
          pointer-events: none;
        }

        .hero-bg-shapes .shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
        }

        .circle-1 {
          top: -10%;
          right: -5%;
          width: 450px;
          height: 450px;
          background: rgba(204, 164, 59, 0.12);
        }

        .circle-2 {
          bottom: -15%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: rgba(0, 180, 216, 0.08);
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(204, 164, 59, 0.12);
          border: 1px solid rgba(204, 164, 59, 0.3);
          color: var(--gold-light);
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
        }

        .hero-section h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.15;
          letter-spacing: -0.5px;
        }

        .hero-desc {
          font-size: 1.15rem;
          color: var(--slate-300);
          margin-bottom: 2.5rem;
          line-height: 1.7;
          max-width: 550px;
        }

        .hero-ctas {
          display: flex;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }

        .hero-trust {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
        }

        .trust-item {
          display: flex;
          flex-direction: column;
        }

        .trust-number {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--gold-light);
          font-family: var(--font-heading);
        }

        .trust-label {
          font-size: 0.8rem;
          color: var(--slate-300);
          font-weight: 600;
          margin-top: 2px;
        }

        .hero-image-wrapper {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .hero-visual-box {
          width: 100%;
          max-width: 420px;
          aspect-ratio: 1;
          border-radius: 2rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow: var(--shadow-xl);
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .hero-card-decoration {
          position: absolute;
          top: -20px;
          right: -10px;
          background: rgba(11, 26, 46, 0.9);
          border: 1px solid rgba(204, 164, 59, 0.3);
          border-radius: 1rem;
          padding: 1.25rem;
          max-width: 220px;
          box-shadow: var(--shadow-lg);
          z-index: 3;
        }

        .card-badge-top {
          font-size: 0.85rem;
          font-weight: 800;
          color: var(--gold-light);
          margin-bottom: 0.25rem;
        }

        .card-desc {
          font-size: 0.75rem;
          color: var(--slate-300);
          line-height: 1.4;
        }

        /* 3. Core Career Benefits Section */
        .benefit-card {
          padding: 2.25rem;
          border-radius: 1.25rem;
          box-shadow: var(--shadow-md);
          transition: transform var(--transition-normal), box-shadow var(--transition-normal);
        }

        .benefit-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-xl);
          border-color: var(--gold-primary);
        }

        .benefit-icon {
          font-size: 2.5rem;
          margin-bottom: 1.25rem;
        }

        .benefit-card h3 {
          font-size: 1.35rem;
          color: var(--primary-navy);
          margin-bottom: 0.75rem;
        }

        .benefit-card p {
          font-size: 0.95rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* 5. Mentor Section Styling */
        .mentor-section {
          position: relative;
        }

        .mentor-image-panel {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .mentor-photo-border {
          position: relative;
          padding: 15px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 2rem;
          max-width: 350px;
          width: 100%;
          aspect-ratio: 0.85;
          box-shadow: var(--shadow-xl);
        }

        .mentor-pic-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1.5rem;
          border: 3px solid rgba(204, 164, 59, 0.4);
        }

        .mentor-tag {
          position: absolute;
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          background: var(--gold-gradient);
          color: var(--primary-navy);
          font-weight: 800;
          font-family: var(--font-heading);
          font-size: 0.85rem;
          padding: 6px 16px;
          border-radius: 50px;
          box-shadow: var(--shadow-gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .mentor-badge {
          display: inline-block;
          background: rgba(204, 164, 59, 0.12);
          border: 1px solid rgba(204, 164, 59, 0.3);
          color: var(--gold-light);
          padding: 4px 12px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .mentor-details-panel h2 {
          font-size: 2.5rem;
          color: var(--text-white);
          margin-bottom: 0.25rem;
        }

        .mentor-sub {
          font-size: 1.25rem;
          color: var(--gold-light);
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .mentor-bio {
          color: var(--slate-300);
          font-size: 1rem;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .mentorship-bullets {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }

        .bullet-row {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .bullet-icon {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: rgba(204, 164, 59, 0.12);
          border: 1px solid rgba(204, 164, 59, 0.3);
          color: var(--gold-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          flex-shrink: 0;
          font-size: 0.8rem;
          margin-top: 2px;
        }

        .bullet-row div {
          color: var(--slate-300);
          font-size: 0.95rem;
          line-height: 1.5;
        }

        .bullet-row strong {
          color: var(--text-white);
        }

        .mentor-signature {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .sig-text {
          font-family: var(--font-heading);
          color: var(--gold-light);
          font-weight: 600;
          font-style: italic;
          font-size: 0.95rem;
        }

        .mentor-cta {
          padding: 0.75rem 1.75rem;
          font-size: 0.95rem;
        }

        /* 6. Eligible Candidate Profiles */
        .profile-card {
          background-color: var(--white);
          border: 1px solid var(--slate-200);
          border-radius: 1.25rem;
          padding: 2.25rem 1.5rem;
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-fast), box-shadow var(--transition-fast);
        }

        .profile-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--slate-300);
        }

        .profile-card h4 {
          font-size: 1.2rem;
          color: var(--primary-navy);
          margin-bottom: 0.75rem;
        }

        .profile-card p {
          color: var(--text-muted);
          line-height: 1.6;
        }

        /* 7. Recruitment Roadmap Timeline */
        .roadmap-timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: 1rem 0;
        }

        .roadmap-timeline::before {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 40px;
          width: 4px;
          background: var(--slate-200);
          border-radius: 2px;
        }

        .timeline-step {
          position: relative;
          display: flex;
          gap: 2rem;
          margin-bottom: 2.5rem;
          align-items: flex-start;
        }

        .timeline-step:last-child {
          margin-bottom: 0;
        }

        .step-number {
          width: 84px;
          height: 84px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid var(--slate-100);
          color: var(--primary-blue);
          font-size: 1.8rem;
          font-weight: 800;
          font-family: var(--font-heading);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          flex-shrink: 0;
          position: relative;
          z-index: 2;
          transition: all var(--transition-fast);
        }

        .timeline-step:hover .step-number {
          border-color: var(--gold-light);
          color: var(--gold-dark);
          transform: scale(1.05);
        }

        .step-content {
          background: var(--white);
          border: 1px solid var(--slate-200);
          padding: 1.75rem;
          border-radius: 1.25rem;
          box-shadow: var(--shadow-sm);
          flex: 1;
        }

        .step-content h4 {
          font-size: 1.35rem;
          color: var(--primary-navy);
          margin-bottom: 0.5rem;
        }

        .step-content p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* 9. Interactive FAQ Accordion Styling */
        .accordion-wrapper {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .accordion-item {
          background-color: var(--white);
          border: 1px solid var(--slate-200);
          border-radius: 0.75rem;
          padding: 1.25rem 1.75rem;
          cursor: pointer;
          transition: all var(--transition-normal);
          box-shadow: var(--shadow-sm);
        }

        .accordion-item:hover {
          border-color: var(--slate-300);
          box-shadow: var(--shadow-md);
        }

        .accordion-item.active {
          border-color: var(--gold-primary);
          background-color: var(--white);
          box-shadow: var(--shadow-md);
        }

        .accordion-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .accordion-question-row h4 {
          font-size: 1.1rem;
          color: var(--primary-navy);
          margin: 0;
          font-weight: 700;
        }

        .accordion-icon {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold-dark);
          line-height: 1;
          flex-shrink: 0;
          transition: transform 0.2s;
        }

        .accordion-answer {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.3s ease-out, opacity 0.25s ease-out, margin-top 0.2s;
        }

        .accordion-answer.open {
          max-height: 250px;
          opacity: 1;
          margin-top: 1rem;
          border-top: 1px solid var(--slate-100);
          padding-top: 1rem;
        }

        .accordion-answer p {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0;
        }

        /* 10. Creative Footer Styling */
        .footer-section {
          background-color: var(--primary-navy);
          color: var(--white);
          padding: 5rem 1.5rem 2rem 1.5rem;
          border-top: 3px solid var(--gold-primary);
        }

        .footer-top {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1.5fr;
          gap: 4rem;
          padding-bottom: 4rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .footer-info-column h3 {
          font-size: 1.4rem;
          color: var(--gold-light);
          margin-bottom: 1.25rem;
        }

        .footer-lic-desc {
          font-size: 0.9rem;
          color: var(--slate-300);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.9rem;
          color: var(--slate-200);
        }

        .footer-links-column h4 {
          font-size: 1.15rem;
          color: var(--text-white);
          margin-bottom: 1.25rem;
        }

        .footer-links-column {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links-column a {
          font-size: 0.9rem;
          color: var(--slate-300);
          transition: var(--transition-fast);
        }

        .footer-links-column a:hover {
          color: var(--gold-light);
          padding-left: 4px;
        }

        .footer-seo-column h4 {
          font-size: 1.15rem;
          color: var(--text-white);
          margin-bottom: 1.25rem;
        }

        .seo-text {
          font-size: 0.85rem;
          color: var(--slate-400);
          line-height: 1.6;
          text-align: justify;
        }

        .footer-bottom {
          padding-top: 2rem;
          text-align: center;
        }

        .copyright-text {
          font-size: 0.9rem;
          color: var(--slate-300);
          margin-bottom: 0.5rem;
        }

        .disclaimer-text {
          font-size: 0.75rem;
          color: var(--slate-400);
          line-height: 1.5;
          max-width: 900px;
          margin: 0 auto;
        }

        /* Floating Bottom Apply bar for mobile screens */
        .mobile-floating-bar {
          position: fixed;
          bottom: 15px;
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 24px);
          max-width: 500px;
          background: rgba(11, 26, 46, 0.92);
          border-color: rgba(255, 255, 255, 0.1);
          border-radius: 1rem;
          padding: 10px 18px;
          z-index: 998;
          display: none;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }

        .mobile-bar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .bar-info {
          display: flex;
          flex-direction: column;
        }

        .bar-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: var(--gold-light);
          font-family: var(--font-heading);
        }

        .bar-sub {
          font-size: 0.7rem;
          color: var(--slate-300);
          font-weight: 600;
        }

        .btn-mobile-bar {
          padding: 8px 18px !important;
          font-size: 0.85rem !important;
          border-radius: 8px !important;
        }

        /* 11. Custom Nav and Mobile Toggle styling */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
        }

        .mobile-toggle .bar {
          width: 25px;
          height: 3px;
          background-color: var(--white);
          margin: 4px 0;
          transition: all 0.3s;
          border-radius: 2px;
        }

        .mobile-toggle .bar.open:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .mobile-toggle .bar.open:nth-child(2) {
          opacity: 0;
        }
        .mobile-toggle .bar.open:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        /* General Mobile & Tablet Responsiveness Rules */
        @media (max-width: 1024px) {
          .footer-top {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
          .footer-seo-column {
            grid-column: span 2;
          }
          .hero-section h1 {
            font-size: 2.75rem;
          }
        }

        @media (max-width: 768px) {
          /* Navigation override */
          .mobile-toggle {
            display: block;
          }
          .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: var(--primary-navy);
            border-bottom: 2px solid var(--gold-primary);
            flex-direction: column;
            padding: 1.5rem;
            gap: 1.25rem;
            display: none;
            box-shadow: var(--shadow-xl);
            border-radius: 0 0 1rem 1rem;
          }
          .nav-menu.active {
            display: flex;
          }
          .btn-nav-apply {
            width: 100%;
            text-align: center;
          }

          /* Floating bottom bar displayed on mobile */
          .mobile-floating-bar {
            display: block;
          }

          /* Hero styling overrides */
          .hero-section {
            padding: 8rem 1.25rem 4rem 1.25rem;
            text-align: center;
          }
          .hero-desc {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-ctas {
            justify-content: center;
            flex-direction: column;
            gap: 0.75rem;
          }
          .hero-trust {
            padding-top: 1.5rem;
            gap: 0.5rem;
          }
          .trust-number {
            font-size: 1.35rem;
          }
          .trust-label {
            font-size: 0.7rem;
          }
          .hero-visual-box {
            display: none; /* remove vector elements on mobile to save vertical space */
          }
          .hero-card-decoration {
            position: static;
            max-width: 100%;
            margin-top: 2rem;
            width: 100%;
          }

          /* Roadmap overrides */
          .roadmap-timeline::before {
            left: 20px;
          }
          .step-number {
            width: 44px;
            height: 44px;
            font-size: 1.15rem;
            border-width: 2px;
          }
          .timeline-step {
            gap: 1rem;
          }

          /* Footer overrides */
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-seo-column {
            grid-column: span 1;
          }
          .footer-section {
            padding: 3rem 1.25rem 5.5rem 1.25rem; /* space at bottom for mobile-bar */
          }
          .disclaimer-text {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </div>
  );
}
