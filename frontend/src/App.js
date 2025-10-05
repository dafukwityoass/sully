import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";
import PaymentDashboard from "./components/PaymentDashboard";
import LoginModal from "./components/LoginModal";
import PayBillModal from "./components/PayBillModal";
import { Toaster } from "./components/ui/toaster";
import { AuthProvider, useAuth } from "./contexts/AuthContext";

const LandingPage = ({ 
  user, 
  onLoginClick, 
  onPayBillClick, 
  onGetStartedClick, 
  onTalkClick,
  onContactClick,
  onSupportClick 
}) => {
  return (
    <>
      <Header 
        onLoginClick={onLoginClick}
        onPayBillClick={onPayBillClick}
        onTalkClick={onTalkClick}
      />
      <HeroSection onGetStartedClick={onGetStartedClick} />
      <ServicesSection />
      <Footer 
        onContactClick={onContactClick}
        onSupportClick={onSupportClick}
      />
    </>
  );
};

function App() {
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isPayBillModalOpen, setIsPayBillModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('landing'); // 'landing' or 'dashboard'

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
    setIsLoginModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
  };

  const handleGetStarted = () => {
    if (user) {
      setCurrentView('dashboard');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handlePayBillClick = () => {
    setIsPayBillModalOpen(true);
  };

  const handleTalkClick = () => {
    // Mock contact form or redirect
    alert('Thanks for your interest! Our sales team will contact you soon.');
  };

  const handleContactClick = () => {
    alert('Contact form would open here. For demo purposes, please use the dashboard features.');
  };

  const handleSupportClick = () => {
    alert('Customer support chat would open here. For demo purposes, please explore the dashboard.');
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              currentView === 'landing' ? (
                <LandingPage
                  user={user}
                  onLoginClick={() => setIsLoginModalOpen(true)}
                  onPayBillClick={handlePayBillClick}
                  onGetStartedClick={handleGetStarted}
                  onTalkClick={handleTalkClick}
                  onContactClick={handleContactClick}
                  onSupportClick={handleSupportClick}
                />
              ) : (
                <PaymentDashboard 
                  user={user} 
                  onLogout={handleLogout} 
                />
              )
            } 
          />
        </Routes>
      </BrowserRouter>

      {/* Modals */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
      />

      <PayBillModal
        isOpen={isPayBillModalOpen}
        onClose={() => setIsPayBillModalOpen(false)}
        user={user}
      />

      <Toaster />
    </div>
  );
}

export default App;