import React, { useState } from 'react';
import { Users, Briefcase, UserCheck, Award, ArrowRight, Lock, UserPlus } from 'lucide-react';
import { PortalType } from '../types';

interface PortalSelectorProps {
  onPortalSelect: (portal: PortalType, action: 'login' | 'signup') => void;
}

const PortalSelector: React.FC<PortalSelectorProps> = ({ onPortalSelect }) => {
  const [hoveredPortal, setHoveredPortal] = useState<string | null>(null);

  const portals = [
    {
      id: 'client' as PortalType,
      title: 'Client Access',
      subtitle: 'Secure Client Portal',
      description: 'Access your personalized dashboard with credentials provided via secure email delivery.',
      icon: Users,
      color: 'from-blue-600 to-cyan-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      hasSignup: false,
      features: ['Account Overview', 'Service History', 'Document Access', 'Support Center']
    },
    {
      id: 'employee' as PortalType,
      title: 'Staff Portal',
      subtitle: 'Internal Team Access',
      description: 'Employee dashboard with company-issued credentials for internal operations and resources.',
      icon: Briefcase,
      color: 'from-emerald-600 to-teal-600',
      bgColor: 'bg-emerald-500/10',
      borderColor: 'border-emerald-500/30',
      hasSignup: false,
      features: ['Work Dashboard', 'Team Resources', 'Schedule Management', 'Internal Tools']
    },
    {
      id: 'agent' as PortalType,
      title: 'Agent Hub',
      subtitle: 'Business Partnership',
      description: 'Register your agency or access existing account with comprehensive business verification.',
      icon: UserCheck,
      color: 'from-amber-600 to-orange-600',
      bgColor: 'bg-amber-500/10',
      borderColor: 'border-amber-500/30',
      hasSignup: true,
      features: ['Client Management', 'Performance Analytics', 'Commission Tracking', 'Business Tools'],
      requirements: 'Business registration, NTN, company documents required'
    },
    {
      id: 'referral' as PortalType,
      title: 'Referral Network',
      subtitle: 'Earn & Grow Program',
      description: 'Join our referral program with KYC verification or access your existing rewards account.',
      icon: Award,
      color: 'from-purple-600 to-pink-600',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      hasSignup: true,
      features: ['Referral Tracking', 'Reward Management', 'Network Analytics', 'Payout History'],
      requirements: 'KYC verification with government ID required'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-20">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-3 mb-6 px-6 py-3 bg-white/5 backdrop-blur-sm rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white/80 text-sm font-medium">Secure Portal Access</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Select Your
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Access Portal
            </span>
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Choose your designated portal below. Each portal is tailored for specific user types with 
            appropriate security measures and functionality.
          </p>
        </div>

        {/* Portal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {portals.map((portal, index) => {
            const Icon = portal.icon;
            const isHovered = hoveredPortal === portal.id;
            
            return (
              <div
                key={portal.id}
                className="group relative animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredPortal(portal.id)}
                onMouseLeave={() => setHoveredPortal(null)}
              >
                {/* Main Card */}
                <div className={`
                  relative h-full p-8 rounded-3xl border backdrop-blur-xl transition-all duration-500
                  ${portal.bgColor} ${portal.borderColor}
                  ${isHovered ? 'scale-105 shadow-2xl shadow-black/20' : 'hover:scale-102'}
                  bg-gradient-to-br from-white/5 to-white/10
                `}>
                  {/* Glow Effect */}
                  <div className={`
                    absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500
                    bg-gradient-to-r ${portal.color} blur-xl -z-10 scale-110
                  `}></div>

                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`
                      p-4 rounded-2xl bg-gradient-to-r ${portal.color} 
                      shadow-lg group-hover:scale-110 transition-transform duration-300
                    `}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="w-3 h-3 bg-white/20 rounded-full mb-2"></div>
                      <div className="w-2 h-2 bg-white/10 rounded-full"></div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-gray-300 transition-all duration-300">
                      {portal.title}
                    </h3>
                    <p className="text-sm font-medium text-white/60 mb-4">
                      {portal.subtitle}
                    </p>
                    <p className="text-white/80 text-sm leading-relaxed mb-6">
                      {portal.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2 mb-6">
                      {portal.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-white/40 rounded-full"></div>
                          <span className="text-white/70 text-xs">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Requirements */}
                    {portal.requirements && (
                      <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl mb-6">
                        <p className="text-yellow-200 text-xs font-medium">
                          📋 {portal.requirements}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={() => onPortalSelect(portal.id, 'login')}
                      className={`
                        w-full flex items-center justify-center space-x-2 py-4 px-6 
                        bg-gradient-to-r ${portal.color} text-white font-semibold rounded-2xl
                        shadow-lg hover:shadow-xl transition-all duration-300 
                        hover:scale-105 active:scale-95 group/btn
                      `}
                    >
                      <Lock className="w-4 h-4" />
                      <span>Access Portal</span>
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    {portal.hasSignup && (
                      <button
                        onClick={() => onPortalSelect(portal.id, 'signup')}
                        className="w-full flex items-center justify-center space-x-2 py-3 px-6 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95 group/btn"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Register New Account</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    )}
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-4 right-4 w-20 h-20 border border-white/10 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 border border-white/5 rounded-full opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '800ms' }}>
          <div className="inline-flex items-center space-x-4 px-8 py-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/60 text-sm">Secure SSL</span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              <span className="text-white/60 text-sm">24/7 Support</span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
              <span className="text-white/60 text-sm">Enterprise Grade</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalSelector;