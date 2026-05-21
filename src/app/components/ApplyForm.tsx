"use client";

import { useState } from "react";

export default function ApplyForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    age: "",
    city: "",
    occupation: "",
    qualification: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your full name.";
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.trim())) {
      return "Please enter a valid 10-digit mobile number.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }
    const ageNum = parseInt(formData.age);
    if (isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      return "LIC Agent registration requires age to be between 18 and 65 years.";
    }
    if (!formData.city.trim()) return "Please enter your city.";
    if (!formData.occupation) return "Please select your current occupation.";
    if (!formData.qualification) return "Please select your educational qualification.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        
        // Build whatsapp prefilled text message
        const waNumber = "919389146867";
        const text = `*New LIC Agent Application*\n\n` +
          `*Name:* ${formData.name}\n` +
          `*Phone:* ${formData.phone}\n` +
          `*Email:* ${formData.email}\n` +
          `*Age:* ${formData.age} years\n` +
          `*City:* ${formData.city}\n` +
          `*Occupation:* ${formData.occupation}\n` +
          `*Qualification:* ${formData.qualification}\n` +
          `*Message:* ${formData.message || "I am ready to start my journey!"}\n\n` +
          `I have also submitted my details online. Please review my profile and guide me on the next steps.`;
        
        const encodedText = encodeURIComponent(text);
        const url = `https://wa.me/${waNumber}?text=${encodedText}`;
        setWhatsappUrl(url);

        // Attempt to open the whatsapp url in a new window automatically
        window.open(url, "_blank");
      } else {
        setErrorMessage(result.error || "An error occurred during submission. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setErrorMessage("Unable to connect to the server. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="success-card glass-card text-center">
        <div className="success-icon-wrapper">
          <svg viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="2.5" className="success-svg-check">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3>Application Submitted Successfully!</h3>
        <p className="success-text">
          Congratulations! Your details have been recorded and sent directly to **DO Siddharth** at `siddharthgunjyal11@gmail.com`.
        </p>
        
        <div className="wa-redirect-box">
          <p className="redirect-note">
            To fast-track your approval, please click the button below to send your application details directly on WhatsApp:
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa-submit"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.62.962 3.21 1.458 4.902 1.459 5.482 0 9.94-4.437 9.943-9.899.002-2.647-1.026-5.133-2.897-7.006C16.717 1.83 14.236.8 11.6.8c-5.485 0-9.94 4.437-9.944 9.899-.001 1.857.505 3.678 1.467 5.282l-.999 3.65 3.754-.985zm11.305-5.32c-.3-.149-1.77-.874-2.046-.975-.276-.101-.476-.149-.676.149-.2.3-.77.975-.944 1.174-.173.199-.347.224-.647.075-.3-.15-1.266-.466-2.41-1.485-.89-.793-1.492-1.773-1.667-2.073-.174-.3-.019-.462.13-.61.135-.133.3-.349.45-.523.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.523-.075-.15-.676-1.63-.926-2.235-.244-.589-.493-.51-.676-.518-.174-.008-.374-.01-.575-.01-.2 0-.525.075-.8.374-.276.3-1.05 1.026-1.05 2.5 0 1.475 1.075 2.897 1.225 3.097.15.2 2.11 3.224 5.116 4.525.715.31 1.273.496 1.71.635.717.228 1.37.196 1.885.119.574-.087 1.77-.724 2.02-1.387.25-.662.25-1.229.175-1.387-.075-.159-.276-.259-.576-.408z" />
            </svg>
            Send Message on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="form-card-wrapper glass-card-light">
      <div className="form-header text-center">
        <h3>Become an LIC Agent</h3>
        <p>Fill out the registration details below. Our recruitment coordinator will schedule your initial interview within 24 hours.</p>
      </div>

      {errorMessage && <div className="error-alert">{errorMessage}</div>}

      <form onSubmit={handleSubmit} className="recruitment-form">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Full Name <span className="req">*</span></label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Mobile Number <span className="req">*</span></label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="form-input"
              placeholder="10-digit number"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address <span className="req">*</span></label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="e.g. name@domain.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="age">Your Age <span className="req">*</span></label>
            <input
              type="number"
              id="age"
              name="age"
              className="form-input"
              placeholder="Must be 18+"
              value={formData.age}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="city">City / Location <span className="req">*</span></label>
            <input
              type="text"
              id="city"
              name="city"
              className="form-input"
              placeholder="Enter your current city"
              value={formData.city}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="qualification">Highest Qualification <span className="req">*</span></label>
            <select
              id="qualification"
              name="qualification"
              className="form-select"
              value={formData.qualification}
              onChange={handleChange}
              disabled={loading}
              required
            >
              <option value="">Select Qualification</option>
              <option value="10th / 12th Pass">10th / 12th Pass</option>
              <option value="Undergraduate">Undergraduate Student</option>
              <option value="Graduate">Graduate (Any Stream)</option>
              <option value="Post Graduate">Post Graduate</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="occupation">Current Occupation <span className="req">*</span></label>
            <select
              id="occupation"
              name="occupation"
              className="form-select"
              value={formData.occupation}
              onChange={handleChange}
              disabled={loading}
              required
            >
              <option value="">Select Current Occupation</option>
              <option value="Student">Student (18+)</option>
              <option value="Unemployed / Fresher">Unemployed / Fresher</option>
              <option value="Private Employee">Salaried (Private / Govt)</option>
              <option value="Business Owner">Business Owner / Merchant</option>
              <option value="Retired Officer">Retired Professional</option>
              <option value="Housewife">Housewife</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="message">Introduce Yourself (Optional)</label>
          <textarea
            id="message"
            name="message"
            className="form-textarea"
            placeholder="Share why you want to become an LIC agent or any experience you have in finance/sales..."
            value={formData.message}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <button type="submit" className="btn btn-primary form-submit-btn" disabled={loading}>
          {loading ? (
            <span className="spinner-loader">Submitting...</span>
          ) : (
            <>
              Apply & Contact on WhatsApp
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-arrow-icon">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </>
          )}
        </button>
      </form>

      <style jsx>{`
        .form-card-wrapper {
          padding: 3rem;
          box-shadow: var(--shadow-xl);
          transition: transform var(--transition-normal);
          font-family: var(--font-sans);
        }

        .form-header h3 {
          font-size: 1.8rem;
          color: var(--primary-navy);
          margin-bottom: 0.5rem;
        }

        .form-header p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 2rem;
          max-width: 550px;
          margin-left: auto;
          margin-right: auto;
        }

        .req {
          color: #dc2626;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 1.25rem;
        }

        .full-width {
          grid-column: span 2;
        }

        .form-submit-btn {
          width: 100%;
          margin-top: 1rem;
          padding: 1rem 2rem;
          border-radius: 0.75rem;
        }

        .btn-arrow-icon {
          transition: transform var(--transition-fast);
        }

        .form-submit-btn:hover .btn-arrow-icon {
          transform: translateX(4px);
        }

        .error-alert {
          background-color: #fee2e2;
          border: 1px solid #fca5a5;
          color: #991b1b;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
          font-weight: 600;
        }

        /* Success Card Styling */
        .success-card {
          padding: 4rem 2rem;
          border-color: var(--gold-primary);
          box-shadow: var(--shadow-xl);
          background: rgba(11, 26, 46, 0.95);
          color: var(--text-white);
          border-radius: 1.5rem;
          font-family: var(--font-sans);
        }

        .success-icon-wrapper {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: var(--gold-gradient);
          color: var(--primary-navy);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 2rem auto;
          box-shadow: var(--shadow-gold);
        }

        .success-card h3 {
          font-size: 2rem;
          color: var(--gold-light);
          margin-bottom: 1rem;
        }

        .success-text {
          font-size: 1.1rem;
          color: var(--slate-300);
          max-width: 600px;
          margin: 0 auto 2.5rem auto;
          line-height: 1.7;
        }

        .wa-redirect-box {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem;
          border-radius: 1.25rem;
          max-width: 500px;
          margin: 0 auto;
        }

        .redirect-note {
          font-size: 0.95rem;
          color: var(--slate-200);
          margin-bottom: 1.5rem;
        }

        .btn-wa-submit {
          background-color: #25d366;
          color: white;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);
          font-family: var(--font-heading);
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          border-radius: 50px;
          padding: 0.875rem 2rem;
          cursor: pointer;
          transition: transform 0.2s, background-color 0.2s;
        }

        .btn-wa-submit:hover {
          transform: translateY(-2px);
          background-color: #20ba5a;
        }

        .spinner-loader {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        @media (max-width: 768px) {
          .form-card-wrapper {
            padding: 1.5rem;
          }
          .form-grid {
            grid-template-columns: 1fr;
          }
          .full-width {
            grid-column: span 1;
          }
          .success-card {
            padding: 2.5rem 1.25rem;
          }
          .success-card h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
