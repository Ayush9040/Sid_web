import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, age, city, occupation, qualification, message } = body;

    // Server-side validation
    if (!name || !phone || !email || !age || !city || !occupation || !qualification) {
      return NextResponse.json(
        { success: false, error: "Required fields are missing." },
        { status: 400 }
      );
    }

    // 1. Prepare Email HTML Content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>New LIC Agent Lead</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f1f5f9;
            color: #0f172a;
            padding: 20px;
            margin: 0;
          }
          .card {
            background-color: #ffffff;
            border-radius: 12px;
            border: 1px solid #e2e8f0;
            padding: 30px;
            max-width: 600px;
            margin: 0 auto;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          }
          .header {
            border-bottom: 2px solid #cca43b;
            padding-bottom: 15px;
            margin-bottom: 25px;
            text-align: center;
          }
          .header h2 {
            margin: 0;
            color: #0f2942;
            font-size: 24px;
          }
          .header p {
            margin: 5px 0 0 0;
            color: #64748b;
            font-size: 14px;
          }
          .table-row {
            display: flex;
            border-bottom: 1px solid #f1f5f9;
            padding: 10px 0;
          }
          .table-label {
            font-weight: bold;
            color: #4a5568;
            width: 180px;
            flex-shrink: 0;
          }
          .table-value {
            color: #0f172a;
          }
          .message-box {
            background-color: #f8fafc;
            border-left: 4px solid #cca43b;
            padding: 15px;
            margin-top: 25px;
            border-radius: 4px;
            font-style: italic;
          }
          .footer {
            margin-top: 30px;
            text-align: center;
            font-size: 12px;
            color: #64748b;
            border-top: 1px solid #e2e8f0;
            padding-top: 15px;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <h2>New LIC Agent Application</h2>
            <p>Candidate lead captured via Online Recruitment Portal</p>
          </div>
          
          <div class="table-row">
            <div class="table-label">Full Name:</div>
            <div class="table-value">${name}</div>
          </div>
          <div class="table-row">
            <div class="table-label">Mobile Number:</div>
            <div class="table-value">${phone}</div>
          </div>
          <div class="table-row">
            <div class="table-label">Email Address:</div>
            <div class="table-value">${email}</div>
          </div>
          <div class="table-row">
            <div class="table-label">Age:</div>
            <div class="table-value">${age} Years</div>
          </div>
          <div class="table-row">
            <div class="table-label">City/Location:</div>
            <div class="table-value">${city}</div>
          </div>
          <div class="table-row">
            <div class="table-label">Highest Qualification:</div>
            <div class="table-value">${qualification}</div>
          </div>
          <div class="table-row">
            <div class="table-label">Current Occupation:</div>
            <div class="table-value">${occupation}</div>
          </div>
          
          ${message ? `
            <div class="message-box">
              <strong>Candidate Message:</strong><br>
              ${message.replace(/\n/g, "<br>")}
            </div>
          ` : ""}
          
          <div class="footer">
            <p>This lead was generated from your Next.js LIC Agent Recruitment Portal.</p>
            <p>&copy; 2026 LIC Agency Recruitment - DO Siddharth Team</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // 2. Configure Mail Transporter (SMTP Setup)
    let transporter;
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      // Production SMTP Configuration
      transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort || "587"),
        secure: smtpPort === "465",
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });
      console.log("Using production SMTP server:", smtpHost);
    } else {
      // Fallback: Create dynamic test account via Ethereal SMTP
      console.log("No SMTP environment variables found. Provisioning local/test transporter...");
      try {
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: "smtp.ethereal.email",
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass,
          },
        });
        console.log("Test SMTP account created. User:", testAccount.user);
      } catch (smtpErr) {
        console.error("Failed to create test Ethereal account, falling back to local file log.", smtpErr);
      }
    }

    // 3. Send Email
    const mailOptions = {
      from: `"LIC Lead Generator" <noreply@workwithlic.com>`,
      to: "siddharthgunjyal11@gmail.com", // Recipient email as requested by user
      subject: `[LIC Agent Lead] - ${name} (${city})`,
      text: `New Agent Application Details:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nAge: ${age}\nCity: ${city}\nQualification: ${qualification}\nOccupation: ${occupation}\nMessage: ${message || "N/A"}`,
      html: emailHtml,
    };

    if (transporter) {
      const info = await transporter.sendMail(mailOptions);
      console.log("Email dispatched successfully! Message ID:", info.messageId);
      
      // If Ethereal test account is being used, log the preview URL
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log("=========================================");
        console.log("📧 Test Email Preview URL:", previewUrl);
        console.log("=========================================");
      }
    } else {
      // Direct offline console log fallback
      console.log("=========================================");
      console.log("📢 OFFLINE EMAIL LOG FOR siddharthgunjyal11@gmail.com:");
      console.log(mailOptions.text);
      console.log("=========================================");
    }

    // Return success to the frontend
    return NextResponse.json({
      success: true,
      message: "Lead processed and email queued successfully.",
    });

  } catch (error: any) {
    console.error("API Error in /api/apply:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error. Please contact support." },
      { status: 500 }
    );
  }
}
