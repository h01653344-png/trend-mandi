import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './lib/auth-context';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import MainToolScreen from './components/MainToolScreen';
import SavedIdeasPage from './components/SavedIdeasPage';
import ProfilePage from './components/ProfilePage';
import WaitlistPopup from './components/WaitlistPopup';

type Page = 'landing' | 'auth' | 'tool' | 'saved' | 'profile';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (!loading) {
      if (user) {
        setCurrentPage('tool');
      } else {
        setCurrentPage('landing');
      }
    }
  }, [user, loading]);

  const handleGetStarted = () => {
    if (user) {
      navigateWithTransition('tool');
    } else {
      navigateWithTransition('auth');
    }
  };

  const handleNavigate = (page: 'tool' | 'saved' | 'profile') => {
    navigateWithTransition(page);
  };

  const navigateWithTransition = (page: Page) => {
    setTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      setTransitioning(false);
    }, 150);
  };

  const handleShowWaitlist = () => {
    setShowWaitlist(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#faf6f1] flex items-center justify-center">
        <div className="text-center fade-in-up">
          <div className="flex justify-center gap-1 mb-4">
            <span className="loading-dot w-3 h-3 bg-[#1a535c] rounded-full"></span>
            <span className="loading-dot w-3 h-3 bg-[#ff6b35] rounded-full"></span>
            <span className="loading-dot w-3 h-3 bg-[#1a535c] rounded-full"></span>
          </div>
          <p className="text-[#2c2c2c]/70">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`transition-opacity duration-150 ${transitioning ? 'opacity-0' : 'opacity-100'}`}>
      {currentPage === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} />
      )}

      {currentPage === 'auth' && (
        <AuthScreen
          onBack={() => navigateWithTransition('landing')}
          onSuccess={() => navigateWithTransition('tool')}
        />
      )}

      {currentPage === 'tool' && user && (
        <MainToolScreen
          onNavigate={handleNavigate}
          onShowWaitlist={handleShowWaitlist}
        />
      )}

      {currentPage === 'saved' && user && (
        <SavedIdeasPage onNavigate={handleNavigate} />
      )}

      {currentPage === 'profile' && user && (
        <ProfilePage onNavigate={handleNavigate} />
      )}

      {showWaitlist && <WaitlistPopup onClose={() => setShowWaitlist(false)} />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
