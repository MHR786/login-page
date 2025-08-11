import React from 'react';
import { useState } from 'react';
import PortalSelector from './components/PortalSelector';
import AnimatedBackground from './components/AnimatedBackground';
import Navigation from './components/Navigation';
import PortalPage from './components/PortalPage';
import { PortalType } from './types';

function App() {
  const [currentPortal, setCurrentPortal] = useState<PortalType>('home');
  const [currentAction, setCurrentAction] = useState<'login' | 'signup'>('login');

  const handlePortalSelect = (portalId: PortalType, action: 'login' | 'signup') => {
    setCurrentPortal(portalId);
    setCurrentAction(action);
  };

  const handleNavigate = (portal: PortalType) => {
    setCurrentPortal(portal);
    if (portal !== 'home') {
      setCurrentAction('login');
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Main Content */}
      <div className="relative z-10">
        <Navigation currentPortal={currentPortal} onNavigate={handleNavigate} />
        
        {currentPortal === 'home' ? (
          <PortalSelector onPortalSelect={handlePortalSelect} />
        ) : (
          <PortalPage portalType={currentPortal} />
        )}
      </div>
    </div>
  );
}

export default App;