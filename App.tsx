
import React, { useState, useEffect } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Overview from './components/Overview';
import AICharacters from './components/AICharacters';
import Orders from './components/Orders';
import Tasks from './components/Tasks';
import Products from './components/Products';
import Grades from './components/Grades';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>(View.OVERVIEW);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync hash with state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as View;
      if (Object.values(View).includes(hash)) {
        setActiveView(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderView = () => {
    switch (activeView) {
      case View.OVERVIEW: return <Overview />;
      case View.AI_CHARACTERS: return <AICharacters />;
      case View.ORDERS: return <Orders />;
      case View.TASKS: return <Tasks />;
      case View.PRODUCTS: return <Products />;
      case View.GRADES: return <Grades />;
      default: return <Overview />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark overflow-hidden">
      <Sidebar 
        activeView={activeView} 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header onMenuClick={() => setIsMobileMenuOpen(true)} activeView={activeView} />
        
        <main className="flex-1 overflow-y-auto relative p-4 md:p-8">
          <div className="max-w-[1400px] mx-auto w-full">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
