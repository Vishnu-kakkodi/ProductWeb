// src/PrivacyPolicy.jsx
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="pp-root">
      <div className="pp-card">
        <h1 className="pp-title">Privacy Policy</h1>
        <p className="pp-subtitle">
          This Privacy Policy explains how we collect, use, and protect your
          information when you use our mobile application and related services.
        </p>

        {/* 1. Information we collect */}
        <div className="pp-section">
          <h2 className="pp-section-title">1. Information We Collect</h2>

          <ul className="pp-list">
            <li>
              <strong>Account details (mandatory):</strong> Your full name,
              email address, and mobile number. These are required to create a
              unique user account and ensure secure communication.
            </li>
            <li>
              <strong>Profile information (optional):</strong> A profile image
              you upload. You may change or remove it anytime.
            </li>
            <li>
              <strong>Listings & transactions:</strong> When you sell or buy
              items (movie tickets, bus tickets), we store
              title, description, price, images, and history for safety and
              functionality.
            </li>
            <li>
              <strong>Usage/technical data:</strong> Device details, app
              version, logs, crash data, and analytics for improving app
              performance and security.
            </li>
          </ul>
        </div>

        {/* 2. How we use your information */}
        <div className="pp-section">
          <h2 className="pp-section-title">2. How We Use Your Information</h2>
          <ul className="pp-list">
            <li>To create and manage your user account.</li>
            <li>
              To enable buying/selling of tickets and items within the app.
            </li>
            <li>
              To securely process payments and refunds through Razorpay.
            </li>
            <li>
              To display your listing info to other users interested in your items.
            </li>
            <li>To provide customer support and resolve issues.</li>
            <li>To improve app performance and enhance user experience.</li>
            <li>
              To prevent fraud, abuse, and maintain platform security.
            </li>
          </ul>
        </div>

        {/* 3. Payments */}
        <div className="pp-section">
          <h2 className="pp-section-title">3. Payments & Third-Party Services</h2>

          <p className="pp-text">
            We use <strong>Razorpay</strong> as our payment gateway.
          </p>
          <ul className="pp-list">
            <li>
              Razorpay directly handles payment card details. We do not store
              full card numbers or sensitive banking information.
            </li>
            <li>
              We may store transaction metadata (amount, timestamp, status) for
              customer support and legal compliance.
            </li>
          </ul>
        </div>

        {/* 4. Deletion */}
        <div className="pp-section">
          <h2 className="pp-section-title">4. Data Retention & Deletion</h2>

          <p className="pp-text">
            You can delete your account and associated data at any
            time using our dedicated delete-account page:
          </p>

          <p className="pp-text">
            <a href="/delete-account" className="pp-link">
              https://backupticket-f3cc6.web.app/delete-account
            </a>
          </p>

        </div>

        {/* 5. Your Rights */}
        <div className="pp-section">
          <h2 className="pp-section-title">5. Your Rights</h2>
          <ul className="pp-list">
            <li>Update your name or profile photo anytime.</li>
            <li>Manage your listings and remove items as needed.</li>
            <li>
              Account and data deletion using the delete-account page.
            </li>
            <li>
              Contact us for questions regarding your data or privacy.
            </li>
          </ul>
        </div>

        {/* 6. Contact */}
        <div className="pp-section">
          <h2 className="pp-section-title">6. Contact Us</h2>
          <p className="pp-text">
            For privacy-related questions or concerns, please email us at:
          </p>
          <p className="pp-text">
            <a href="mailto:backlogtickets@gmail.com" className="pp-link">
              backlogtickets@gmail.com
            </a>
          </p>
        </div>

        <p className="pp-updated">Last updated: 06 December 2025</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
