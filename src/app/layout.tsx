import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import StyledJsxRegistry from "./registry";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Become a LIC Agent | Elite Mentorship by DO Siddharth",
  description: "Join LIC of India as an agent under the expert guidance of Development Officer Siddharth. Earn unlimited commission, lifetime passive income, flexible hours, and global rewards. Start your prestigious career today!",
  keywords: [
    "Become LIC Agent",
    "Join LIC India",
    "LIC Agent Career",
    "LIC recruitment 2026",
    "Siddharth DO LIC",
    "Insurance Agent Job",
    "Passive Income Career",
    "LIC Recruitment Online",
    "IRDAI Exam Prep",
    "LIC agent benefits"
  ],
  authors: [{ name: "Siddharth", url: "https://workwithlic.com" }],
  viewport: "width=device-width, initial-scale=1.0",
  robots: "index, follow",
  openGraph: {
    title: "Become a LIC Agent | Elite Mentorship by DO Siddharth",
    description: "Start a high-earning career with LIC of India. Enjoy unlimited commissions, flexible timings, and direct mentorship by DO Siddharth. Apply today!",
    url: "https://workwithlic.com",
    siteName: "LIC Agent Recruitment - Siddharth",
    images: [
      {
        url: "/siddharth.jpg",
        width: 800,
        height: 800,
        alt: "Siddharth - Development Officer",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${outfit.variable}`}>
      <head>
        {/* Structured Schema for Local Job Posting & Careers */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "JobPosting",
              "title": "Life Insurance Agent / Wealth Consultant",
              "description": "Establish a prestigious career as a Life Insurance Agent with LIC of India. Responsibilities include advising clients on life insurance products, building long-term financial relationships, and managing a sales portfolio. Direct mentorship, IRDAI exam training, and standard licensing support will be provided by Development Officer Siddharth. Enjoy flexible work hours, full-time or part-time feasibility, unlimited commission-based earnings, and lifetime renewal royalties.",
              "datePosted": "2026-05-19",
              "validThrough": "2027-12-31",
              "employmentType": ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
              "hiringOrganization": {
                "@type": "Organization",
                "name": "Life Insurance Corporation of India (LIC)",
                "sameAs": "https://www.licindia.in"
              },
              "jobLocation": {
                "@type": "Place",
                "address": {
                  "@type": "PostalAddress",
                  "addressCountry": "IN"
                }
              },
              "baseSalary": {
                "@type": "MonetaryAmount",
                "currency": "INR",
                "value": {
                  "@type": "QuantitativeValue",
                  "value": 50000,
                  "unitText": "MONTH",
                  "description": "Performance-based commission structures with unlimited potential income."
                }
              }
            })
          }}
        />
      </head>
      <body>
        <StyledJsxRegistry>{children}</StyledJsxRegistry>
      </body>
    </html>
  );
}
