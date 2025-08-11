import React, { useState } from 'react';
import { Users, Briefcase, UserCheck, Award } from 'lucide-react';
import { PortalType } from '../types';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

interface PortalPageProps {
  portalType: PortalType;
}

const PortalPage: React.FC<PortalPageProps> = ({ portalType }) => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');

  const portalConfig = {
    client: {
      title: 'Client Portal',
      description: 'Access your account with credentials provided via email',
      icon: Users,
      hasSignup: false,
      gradient: 'rgba(59, 130, 246, 0.15), rgba(37, 99, 235, 0.25)',
      color: 'blue'
    },
    employee: {
      title: 'Employee Portal',
      description: 'Staff access with company-provided credentials',
      icon: Briefcase,
      hasSignup: false,
      gradient: 'rgba(16, 185, 129, 0.15), rgba(5, 150, 105, 0.25)',
      color: 'green'
    },
    agent: {
      title: 'Agent Portal',
      description: 'Register your agency or login to your existing account',
      icon: UserCheck,
      hasSignup: true,
      gradient: 'rgba(245, 158, 11, 0.15), rgba(217, 119, 6, 0.25)',
      color: 'amber'
    },
    referral: {
      title: 'Referral Portal',
      description: 'Join our referral program or access your existing account',
      icon: Award,
      hasSignup: true,
      gradient: 'rgba(168, 85, 247, 0.15), rgba(147, 51, 234, 0.25)',
      color: 'purple'
    }
  };

  const config = portalConfig[portalType];
  const Icon = config.icon;

  const handleLogin = (email: string, password: string) => {
    console.log(`Login attempt for ${portalType}:`, { email, password });
    // TODO: Implement actual login logic
  };

  const handleSignup = (data: any) => {
    console.log(`Signup attempt for ${portalType}:`, data);
    // TODO: Implement actual signup logic
  };

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          {/* Portal Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <div className="flex justify-center mb-6">
              <div className={`p-8 rounded-3xl bg-gradient-to-r ${config.gradient.replace('0.15', '0.3').replace('0.25', '0.4')} backdrop-blur-sm border border-white/20 shadow-2xl`}>
                <Icon className="w-16 h-16 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {config.title}
            </h1>
            <p className="text-white/80 text-xl max-w-2xl mx-auto leading-relaxed">
              {config.description}
            </p>
          </div>

          {/* Form Container */}
          <div 
            className="bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden animate-fade-in-up"
            style={{ 
              animationDelay: '200ms',
              background: `linear-gradient(135deg, ${config.gradient.replace('0.15', '0.08').replace('0.25', '0.12')})`
            }}
          >
            {/* Tab Navigation */}
            {config.hasSignup && (
              <div className="flex border-b border-white/10 bg-white/5">
                <button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-6 px-8 text-center font-semibold transition-all duration-300 relative ${
                    activeTab === 'login'
                      ? 'text-white bg-white/10'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {activeTab === 'login' && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-full"></div>
                  )}
                  Login
                </button>
                <button
                  onClick={() => setActiveTab('signup')}
                  className={`flex-1 py-6 px-8 text-center font-semibold transition-all duration-300 relative ${
                    activeTab === 'signup'
                      ? 'text-white bg-white/10'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {activeTab === 'signup' && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-full"></div>
                  )}
                  Sign Up
                </button>
              </div>
            )}

            {/* Form Content */}
            <div className="p-10">
              {activeTab === 'login' ? (
                <LoginForm
                  portalType={config.title}
                  onSubmit={handleLogin}
                />
              ) : (
                <SignupForm
                  portalType={portalType}
                  onSubmit={handleSignup}
                />
              )}
            </div>

            {/* Additional Info */}
            {config.hasSignup && (
              <div className="px-10 pb-10">
                <div className="p-6 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl border border-yellow-500/20 backdrop-blur-sm">
                  <p className="text-yellow-100 text-sm text-center leading-relaxed">
                    {portalType === 'agent' && (
                      <>
                        <strong className="text-yellow-200 block mb-2">📋 Business Registration Required</strong>
                        Please have your company credentials, NTN number, and business registration documents ready for verification.
                      </>
                    )}
                    {portalType === 'referral' && (
                      <>
                        <strong className="text-yellow-200 block mb-2">🔐 KYC Verification Required</strong>
                        Valid government-issued ID and supporting documents are required for account activation.
                      </>
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalPage;