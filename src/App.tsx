import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { CampaignIntake } from './components/CampaignIntake';
import { DiscoveryResults } from './components/DiscoveryResults';
import { CampaignBlueprint } from './components/CampaignBlueprint';
import { SignalFeedbackDashboard } from './components/SignalFeedbackDashboard';
import { PageIntelligenceProfile } from './components/PageIntelligenceProfile';
import { MarketIntelligence } from './components/MarketIntelligence';
import { CampaignVersioning } from './components/CampaignVersioning';
import { AdminControls } from './components/AdminControls';
import { GlobalPageGraph } from './components/GlobalPageGraph';
import { AttentionFlowRouter } from './components/AttentionFlowRouter';
import { CreatorSpotlight } from './components/CreatorSpotlight';
import { Header } from './components/Header';
import { analytics } from './services/analytics';
import { logger } from './services/logger';
import { initWorker } from './services/worker/processor';

type View = 'dashboard' | 'intake' | 'discovery' | 'blueprint' | 'signals' | 'page-profile' | 'markets' | 'versioning' | 'admin' | 'graph' | 'flow-router' | 'spotlight';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [campaignData, setCampaignData] = useState<any>(null);
  const [selectedPage, setSelectedPage] = useState<any>(null);
  const [userRole, setUserRole] = useState<'admin' | 'client' | 'read-only'>('admin');

  // Initialize services
  useState(() => {
    analytics.init();
    logger.init();
    initWorker();
    analytics.track('APP_LOADED');
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header 
        currentView={currentView} 
        onNavigate={setCurrentView}
        userRole={userRole}
      />
      
      <main>
        {currentView === 'dashboard' && (
          <Dashboard 
            onCreateCampaign={() => setCurrentView('intake')}
            onViewSignals={() => setCurrentView('signals')}
            onViewMarkets={() => setCurrentView('markets')}
            onViewGraph={() => setCurrentView('graph')}
            onViewSpotlight={() => setCurrentView('spotlight')}
          />
        )}
        
        {currentView === 'intake' && (
          <CampaignIntake 
            onComplete={(data) => {
              setCampaignData(data);
              setCurrentView('discovery');
            }}
            onCancel={() => setCurrentView('dashboard')}
          />
        )}
        
        {currentView === 'discovery' && (
          <DiscoveryResults 
            campaignData={campaignData}
            onContinue={() => setCurrentView('blueprint')}
            onBack={() => setCurrentView('intake')}
            onViewPageProfile={(page) => {
              setSelectedPage(page);
              setCurrentView('page-profile');
            }}
          />
        )}
        
        {currentView === 'blueprint' && (
          <CampaignBlueprint 
            campaignData={campaignData}
            onBack={() => setCurrentView('discovery')}
            onViewVersions={() => setCurrentView('versioning')}
          />
        )}

        {currentView === 'signals' && (
          <SignalFeedbackDashboard 
            onBack={() => setCurrentView('dashboard')}
            onViewPageProfile={(page) => {
              setSelectedPage(page);
              setCurrentView('page-profile');
            }}
          />
        )}

        {currentView === 'page-profile' && (
          <PageIntelligenceProfile 
            page={selectedPage}
            onBack={() => setCurrentView('signals')}
          />
        )}

        {currentView === 'markets' && (
          <MarketIntelligence 
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'versioning' && (
          <CampaignVersioning 
            campaignData={campaignData}
            onBack={() => setCurrentView('blueprint')}
          />
        )}

        {currentView === 'admin' && userRole === 'admin' && (
          <AdminControls 
            onBack={() => setCurrentView('dashboard')}
          />
        )}

        {currentView === 'graph' && (
          <GlobalPageGraph 
            onBack={() => setCurrentView('dashboard')}
            onViewPage={(page) => {
              setSelectedPage(page);
              setCurrentView('page-profile');
            }}
            onBuildRoute={(path) => {
              setCampaignData({ ...campaignData, routePath: path });
              setCurrentView('flow-router');
            }}
          />
        )}

        {currentView === 'flow-router' && (
          <AttentionFlowRouter 
            campaignData={campaignData}
            onBack={() => setCurrentView('graph')}
          />
        )}

        {currentView === 'spotlight' && (
          <CreatorSpotlight 
            onBack={() => setCurrentView('dashboard')}
            onViewProfile={(creator) => {
              setSelectedPage(creator);
              setCurrentView('page-profile');
            }}
          />
        )}
      </main>
    </div>
  );
}