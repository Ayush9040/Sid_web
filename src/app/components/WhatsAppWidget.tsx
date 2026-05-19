"use client";

import { useState, useEffect } from "react";

export default function WhatsAppWidget() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 2.5 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2500);

    // Hide tooltip automatically after 8 seconds
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 8500);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  const whatsappNumber = "919389146867";
  const defaultMessage = encodeURIComponent(
    "Hi Siddharth sir, I visited your recruitment portal and want to join your team as an LIC Agent. Please guide me on the registration process!"
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

  return (
    <div className="whatsapp-wrapper">
      {showTooltip && (
        <div className="whatsapp-tooltip">
          <span>Chat with ADO Siddharth 💬</span>
          <button className="close-tooltip" onClick={() => setShowTooltip(false)}>
            &times;
          </button>
        </div>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn animate-pulse-ring"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          className="whatsapp-svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.62.962 3.21 1.458 4.902 1.459 5.482 0 9.94-4.437 9.943-9.899.002-2.647-1.026-5.133-2.897-7.006C16.717 1.83 14.236.8 11.6.8c-5.485 0-9.94 4.437-9.944 9.899-.001 1.857.505 3.678 1.467 5.282l-.999 3.65 3.754-.985zm11.305-5.32c-.3-.149-1.77-.874-2.046-.975-.276-.101-.476-.149-.676.149-.2.3-.77.975-.944 1.174-.173.199-.347.224-.647.075-.3-.15-1.266-.466-2.41-1.485-.89-.793-1.492-1.773-1.667-2.073-.174-.3-.019-.462.13-.61.135-.133.3-.349.45-.523.15-.174.2-.299.3-.498.1-.2.05-.374-.025-.523-.075-.15-.676-1.63-.926-2.235-.244-.589-.493-.51-.676-.518-.174-.008-.374-.01-.575-.01-.2 0-.525.075-.8.374-.276.3-1.05 1.026-1.05 2.5 0 1.475 1.075 2.897 1.225 3.097.15.2 2.11 3.224 5.116 4.525.715.31 1.273.496 1.71.635.717.228 1.37.196 1.885.119.574-.087 1.77-.724 2.02-1.387.25-.662.25-1.229.175-1.387-.075-.159-.276-.259-.576-.408z" />
        </svg>
      </a>

      <style jsx global>{`
        .whatsapp-wrapper {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 12px;
        }

        .whatsapp-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: #25d366;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
          cursor: pointer;
          transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275), background-color 0.2s;
          text-decoration: none;
        }

        .whatsapp-btn:hover {
          transform: scale(1.1);
          background-color: #20ba5a;
        }

        .whatsapp-svg {
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
        }

        .whatsapp-tooltip {
          background-color: #0b1a2e;
          color: white;
          padding: 10px 16px;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.15);
          display: flex;
          align-items: center;
          gap: 8px;
          animation: slideInUp 0.3s ease-out;
          max-width: 250px;
          text-align: right;
          font-family: var(--font-sans);
        }

        .close-tooltip {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.6);
          font-size: 1.2rem;
          cursor: pointer;
          padding: 0;
          line-height: 1;
          margin-left: 4px;
          transition: color 0.15s;
        }

        .close-tooltip:hover {
          color: white;
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 768px) {
          .whatsapp-wrapper {
            bottom: 80px; /* offset to avoid overlapping the floating Apply bar */
            right: 16px;
          }
          .whatsapp-btn {
            width: 50px;
            height: 50px;
          }
          .whatsapp-svg {
            width: 26px;
            height: 26px;
          }
        }
      `}</style>
    </div>
  );
}
