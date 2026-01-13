// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DeletePage from "./DeletePage";
import PrivacyPolicy from "./PrivacyPolicy";
import AboutUs from "./AboutUs";
import PrivacyPolicyy from "./Privacy";
import PropertyListingLanding from "./PropertyListingLanding";


const App = () => {
  return (
    <Router>
      <Routes>
        {/* Privacy Policy as home page */}
                <Route path="/home" element={<PropertyListingLanding />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/spinchoice-privacy" element={<PrivacyPolicyy />} />

<Route path="/about" element={<AboutUs />} />
        {/* Delete Account page */}
        <Route path="/delete-account" element={<DeletePage />} />
      </Routes>
    </Router>
  );
};

export default App;
