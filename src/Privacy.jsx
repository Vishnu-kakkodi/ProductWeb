// src/PrivacyPolicy.jsx
import React from "react";
import "./PrivacyPolicy.css";

const PrivacyPolicyy = () => {
  return (
    <div className="pp-root">
      <div className="pp-card">
        <h1 className="pp-title">Privacy Policy</h1>
        <p className="pp-subtitle">
          This Privacy Policy explains how Spin Wheel Picker handles user
          information. This app is designed to be simple, safe, and completely
          privacy-friendly.
        </p>

        {/* 1. Information We Collect */}
        <div className="pp-section">
          <h2 className="pp-section-title">1. Information We Collect</h2>

          <p className="pp-text">
            <strong>We do not collect, store, or share any personal information.</strong>
          </p>

          <ul className="pp-list">
            <li>
              No account creation is required — we do not ask for your name,
              email, phone number, or address.
            </li>
            <li>
              The names you enter inside the wheel are used only temporarily for
              that session and are not uploaded to any server.
            </li>
            <li>
              We do not collect any device information, location data, analytics,
              or usage statistics.
            </li>
            <li>
              We do not store data on external servers or cloud databases.
            </li>
          </ul>
        </div>

        {/* 2. How We Use Information */}
        <div className="pp-section">
          <h2 className="pp-section-title">2. How We Use Your Information</h2>

          <p className="pp-text">
            Since we do not collect any user information, there is no usage,
            processing, or storage of personal data.
          </p>

          <ul className="pp-list">
            <li>
              Names or items you enter are used only to spin the wheel and pick a
              random option.
            </li>
            <li>
              All actions happen locally on your device.
            </li>
            <li>
              No data is transmitted to any remote server.
            </li>
          </ul>
        </div>

        {/* 3. Third-Party Services */}
        <div className="pp-section">
          <h2 className="pp-section-title">3. Third-Party Services</h2>

          <p className="pp-text">
            Spin Wheel Picker does not integrate any third-party SDKs, ads,
            analytics tools, payment gateways, or tracking frameworks.
          </p>

          <ul className="pp-list">
            <li>No Google Analytics</li>
            <li>No Ads or Ad-tracking</li>
            <li>No Payment Gateways</li>
            <li>No Third-Party Data Sharing</li>
          </ul>
        </div>

        {/* 4. Data Retention */}
        <div className="pp-section">
          <h2 className="pp-section-title">4. Data Retention & Deletion</h2>

          <p className="pp-text">
            Since we do not store personal data or maintain accounts, there is no
            retained information to delete.
          </p>

          <p className="pp-text">
            Any names you type inside the wheel remain only on your device and are
            removed automatically when you close or uninstall the app.
          </p>
        </div>

        {/* 5. Your Rights */}
        <div className="pp-section">
          <h2 className="pp-section-title">5. Your Rights</h2>

          <p className="pp-text">
            As we do not collect or store personal data, the following rights are
            inherently protected:
          </p>

          <ul className="pp-list">
            <li>No data is tracked or shared.</li>
            <li>No account exists, so no account deletion is required.</li>
            <li>
              All information stays on your device and is fully under your
              control.
            </li>
          </ul>
        </div>

        {/* 6. Safety */}
        <div className="pp-section">
          <h2 className="pp-section-title">6. Safe & Non-Gambling App</h2>

          <ul className="pp-list">
            <li>
              Spin Wheel Picker is a fun decision-making tool only — not a gambling
              or betting game.
            </li>
            <li>No money is involved.</li>
            <li>No prizes, rewards, coins, or virtual currency.</li>
            <li>No in-app purchases or payments.</li>
          </ul>
        </div>

        {/* 7. Children's Privacy */}
        <div className="pp-section">
          <h2 className="pp-section-title">7. Children&apos;s Privacy</h2>

          <p className="pp-text">
            The app is safe for all ages as it collects no personal data of any
            kind. Parents may supervise usage if needed.
          </p>
        </div>

        {/* 8. Contact */}
        <div className="pp-section">
          <h2 className="pp-section-title">8. Contact Us</h2>

          <p className="pp-text">
            For any privacy-related questions, you can contact us at:
          </p>

          <p className="pp-text">
            <a href="mailto:contact@spinwheelpicker.com" className="pp-link">
              contact@spinwheelpicker.com
            </a>
          </p>
        </div>

        <p className="pp-updated">Last updated: 06 December 2025</p>
      </div>
    </div>
  );
};

export default PrivacyPolicyy;
