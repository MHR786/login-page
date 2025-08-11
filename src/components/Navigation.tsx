import React from 'react';
import { ArrowLeft, Building2, Home } from 'lucide-react';
import { PortalType } from '../types';

interface NavigationProps {
  currentPortal: PortalType;
  onNavigate: (portal: PortalType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPortal, onNavigate }) => {
  const portals = [
    { id: 'client' as PortalType, title: 'Client' },
    { id: 'employee' as PortalType, title: 'Employee' },
    { id: 'agent' as PortalType, title: 'Agent' },
    { id: 'referral' as PortalType, title: 'Referral' }
  ];

  if (currentPortal === 'home') {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 pt-6 pb-4 bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Portal Hub</h1>
                <p className="text-xs text-white/60">Secure Access Gateway</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/80 text-sm">System Online</span>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 pb-4 bg-black/20 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 p-3 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 group hover:scale-105"
          >
            <Home className="w-4 h-4 text-white group-hover:text-blue-300 transition-colors" />
            <span className="text-white group-hover:text-blue-300 transition-colors text-sm font-medium">Home</span>
          </button>

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div className="text-center">
              <h1 className="text-lg font-bold text-white">Portal Hub</h1>
              <p className="text-xs text-white/60">Secure Gateway</p>
            </div>
          </div>

          {/* Portal Navigation */}
          <div className="flex items-center space-x-1 p-2 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20">
            {portals.map((portal) => (
              <button
                key={portal.id}
                onClick={() => onNavigate(portal.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  currentPortal === portal.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                    : 'text-white/80 hover:text-white hover:bg-white/10 hover:scale-105'
                }`}
              >
                {portal.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;