"use client";

import { useState } from "react";

export default function Calculator() {
  const [policies, setPolicies] = useState(15);
  const [premium, setPremium] = useState(30000);

  // LIC Agent Commission Constants (Standard Industry Guidelines)
  const firstYearRate = 0.25; // 25% Basic Commission
  const bonusRate = 0.10;     // Up to 10% Additional Benefits/Bonus Commission
  const totalFirstYearRate = firstYearRate + bonusRate; // 35% Total First Year
  const renewalRate = 0.05;   // 5% Lifetime Renewal Commission (Blended)

  // Calculations
  const yearlyNewPremium = policies * 12 * premium;
  const firstYearCommission = Math.round(yearlyNewPremium * firstYearRate);
  const firstYearBonus = Math.round(yearlyNewPremium * bonusRate);
  const totalFirstYearEarnings = firstYearCommission + firstYearBonus;
  // Per-policy breakdown (useful for quick sanity checks)
  const perPolicyCommission = Math.round(premium * firstYearRate);
  const perPolicyBonus = Math.round(premium * bonusRate);
  const perPolicyTotal = perPolicyCommission + perPolicyBonus;
  
  // Compounded 5-Year Income Projection (Assuming agent sells the same volume every year)
  // Year 1: New Biz Commission
  // Year 2: New Biz + Year 1 Renewal
  // Year 3: New Biz + Year 1 Renewal + Year 2 Renewal
  // ... and so on
  const year1 = totalFirstYearEarnings;
  const year2 = totalFirstYearEarnings + Math.round(yearlyNewPremium * renewalRate);
  const year3 = totalFirstYearEarnings + Math.round(yearlyNewPremium * renewalRate * 2);
  const year5 = totalFirstYearEarnings + Math.round(yearlyNewPremium * renewalRate * 4);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="calculator-card glass-card-light">
      <div className="calculator-header text-center">
        <h3>Commission & Income Estimator</h3>
        <p>LIC agents enjoy compounding passive income. Drag the sliders below to see your potential earnings!</p>
      </div>

      <div className="sliders-section">
        {/* Sliders Control */}
        <div className="slider-group">
          <div className="slider-label-row">
            <span>Policies Sold / Month</span>
            <span className="slider-value">{policies} Policies</span>
          </div>
          <input
            type="range"
            min="2"
            max="50"
            value={policies}
            onChange={(e) => setPolicies(parseInt(e.target.value))}
            className="custom-slider"
          />
          <div className="slider-limits">
            <span>2</span>
            <span>50</span>
          </div>
        </div>

        <div className="slider-group">
          <div className="slider-label-row">
            <span>Average Policy Premium (Yearly)</span>
            <span className="slider-value">{formatCurrency(premium)}</span>
          </div>
          <input
            type="range"
            min="10000"
            max="100000"
            step="5000"
            value={premium}
            onChange={(e) => setPremium(parseInt(e.target.value))}
            className="custom-slider"
          />
          <div className="slider-limits">
            <span>₹10,000</span>
            <span>₹1,00,000</span>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="results-grid">
        <div className="result-box key-result">
          <span className="result-title">First Year Total Income</span>
          <span className="result-amount highlight-gold">
            {formatCurrency(totalFirstYearEarnings)}
          </span>
          <span className="result-breakdown">
            (Basic: {formatCurrency(firstYearCommission)} + Bonus: {formatCurrency(firstYearBonus)})
          </span>
        </div>

        <div className="result-box">
          <span className="result-title">Per-Policy Commission (Yearly)</span>
          <span className="result-amount">
            {formatCurrency(perPolicyTotal)}
          </span>
          <span className="result-breakdown">
            (Basic: {formatCurrency(perPolicyCommission)} + Bonus: {formatCurrency(perPolicyBonus)})
          </span>
        </div>

        <div className="result-box">
          <span className="result-title">Monthly Average Earnings</span>
          <span className="result-amount">
            {formatCurrency(Math.round(totalFirstYearEarnings / 12))}
          </span>
          <span className="result-desc">In your very first year of joining</span>
        </div>

        <div className="result-box">
          <span className="result-title">Annual Passive Renewal</span>
          <span className="result-amount accent-teal-text">
            {formatCurrency(Math.round(yearlyNewPremium * renewalRate))}
          </span>
          <span className="result-desc">Paid every single year clients renew!</span>
        </div>
      </div>

      {/* Compounding wealth projection */}
      <div className="compounding-section">
        <h4>The Power of Compounding Passive Income</h4>
        <p className="compounding-note">
          Unlike salaried jobs where you start from zero every month, as an LIC agent, you keep earning renewal commissions on old policies while writing new ones. Here is your projected annual income:
        </p>

        <div className="bars-container">
          <div className="bar-wrapper">
            <div className="bar-label">Year 1</div>
            <div className="bar-outer">
              <div className="bar-inner" style={{ width: "25%" }}></div>
            </div>
            <div className="bar-value">{formatCurrency(year1)}</div>
          </div>

          <div className="bar-wrapper">
            <div className="bar-label">Year 2</div>
            <div className="bar-outer">
              <div className="bar-inner" style={{ width: "45%" }}></div>
            </div>
            <div className="bar-value">{formatCurrency(year2)}</div>
          </div>

          <div className="bar-wrapper">
            <div className="bar-label">Year 3</div>
            <div className="bar-outer">
              <div className="bar-inner" style={{ width: "65%" }}></div>
            </div>
            <div className="bar-value">{formatCurrency(year3)}</div>
          </div>

          <div className="bar-wrapper">
            <div className="bar-label">Year 5</div>
            <div className="bar-outer">
              <div className="bar-inner highlighted" style={{ width: "95%" }}></div>
            </div>
            <div className="bar-value font-bold">{formatCurrency(year5)} / yr</div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .calculator-card {
          padding: 2.5rem;
          margin-top: 1rem;
          box-shadow: var(--shadow-xl);
          transition: transform var(--transition-normal);
          font-family: var(--font-sans);
        }

        .calculator-header h3 {
          font-size: 1.8rem;
          color: var(--primary-navy);
          margin-bottom: 0.5rem;
        }

        .calculator-header p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .sliders-section {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          margin-bottom: 2.5rem;
        }

        .slider-group {
          display: flex;
          flex-direction: column;
        }

        .slider-label-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--slate-800);
        }

        .slider-value {
          color: var(--primary-blue);
          font-family: var(--font-heading);
          font-weight: 700;
        }

        .custom-slider {
          -webkit-appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 4px;
          background: var(--slate-200);
          outline: none;
          margin: 10px 0;
          transition: background 0.15s;
        }

        .custom-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--gold-gradient);
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: transform 0.1s;
          border: 2px solid white;
        }

        .custom-slider::-webkit-slider-thumb:hover {
          transform: scale(1.15);
        }

        .slider-limits {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 4px;
        }

        .results-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr 1fr;
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }

        .result-box {
          background: var(--white);
          border: 1px solid var(--slate-200);
          padding: 1.5rem;
          border-radius: 1rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          box-shadow: var(--shadow-sm);
        }

        .key-result {
          border-color: var(--gold-primary);
          background: linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(252,248,235,0.7) 100%);
        }

        .result-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--slate-800);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }

        .result-amount {
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--primary-navy);
          font-family: var(--font-heading);
          line-height: 1.1;
        }

        .highlight-gold {
          color: var(--gold-dark);
          text-shadow: 0 1px 2px rgba(0,0,0,0.02);
        }

        .accent-teal-text {
          color: #008fa7;
        }

        .result-breakdown {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.5rem;
          font-weight: 500;
        }

        .result-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
          font-weight: 500;
        }

        .compounding-section {
          border-top: 1px solid var(--slate-200);
          padding-top: 2rem;
        }

        .compounding-section h4 {
          font-size: 1.25rem;
          color: var(--primary-navy);
          margin-bottom: 0.5rem;
        }

        .compounding-note {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .bars-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bar-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bar-label {
          width: 60px;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--slate-800);
        }

        .bar-outer {
          flex: 1;
          height: 16px;
          background-color: var(--slate-100);
          border-radius: 8px;
          overflow: hidden;
        }

        .bar-inner {
          height: 100%;
          background-color: var(--slate-300);
          border-radius: 8px;
          transition: width 0.4s ease-out;
        }

        .bar-inner.highlighted {
          background: var(--gold-gradient);
        }

        .bar-value {
          width: 140px;
          text-align: right;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--slate-900);
          font-family: var(--font-heading);
        }

        .font-bold {
          font-weight: 800;
          color: var(--gold-dark);
        }

        @media (max-width: 768px) {
          .calculator-card {
            padding: 1.5rem;
          }
          .results-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .bar-label {
            width: 45px;
            font-size: 0.8rem;
          }
          .bar-value {
            width: 100px;
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
}
