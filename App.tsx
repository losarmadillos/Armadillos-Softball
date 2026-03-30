import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import HomePage from './components/HomePage';
import Roster from './components/Roster';
import Stats from './components/Stats';
import Schedule from './components/Schedule';
import Merchandise from './components/Merchandise';
import Settings from './components/Settings';
import { Player, Game, TeamSettings, MerchItem } from './types';
import { initialPlayers, initialGames, initialSettings } from './data/initialData';

const STORAGE_KEYS = {
  players: 'softball_players',
  games: 'softball_games',
  settings: 'softball_settings',
  merchandise: 'softball_merchandise',
};

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function AppContent() {
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [players, setPlayers] = useState<Player[]>(() => 
    loadFromStorage(STORAGE_KEYS.players, initialPlayers)
  );
  const [games, setGames] = useState<Game[]>(() => 
    loadFromStorage(STORAGE_KEYS.games, initialGames)
  );
  const [settings, setSettings] = useState<TeamSettings>(() => 
    loadFromStorage(STORAGE_KEYS.settings, initialSettings)
  );
  const [merchandise, setMerchandise] = useState<MerchItem[]>(() => 
    loadFromStorage(STORAGE_KEYS.merchandise, [])
  );

  // Redirect from settings if not admin
  useEffect(() => {
    if (activeTab === 'settings' && !isAdmin) {
      setActiveTab('home');
    }
  }, [activeTab, isAdmin]);

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.players, JSON.stringify(players));
  }, [players]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.games, JSON.stringify(games));
  }, [games]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.merchandise, JSON.stringify(merchandise));
  }, [merchandise]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage settings={settings} players={players} games={games} />;
      case 'roster':
        return <Roster settings={settings} players={players} setPlayers={setPlayers} />;
      case 'stats':
        return <Stats settings={settings} players={players} setPlayers={setPlayers} />;
      case 'schedule':
        return <Schedule settings={settings} games={games} setGames={setGames} />;
      case 'merch':
        return <Merchandise settings={settings} merchandise={merchandise} setMerchandise={setMerchandise} />;
      case 'settings':
        return isAdmin ? <Settings settings={settings} setSettings={setSettings} /> : <HomePage settings={settings} players={players} games={games} />;
      default:
        return <HomePage settings={settings} players={players} games={games} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header 
        settings={settings} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <footer 
        className="mt-12 py-6 text-center text-white/80"
        style={{ backgroundColor: settings.primaryColor }}
      >
        <p className="text-lg font-medium flex items-center justify-center space-x-2">
          <span>{settings.logoEmoji}</span>
          <span>{settings.teamName} Softball</span>
          <span>{settings.logoEmoji}</span>
        </p>
        <p className="text-sm mt-1">{settings.season} • Go {settings.teamName}!</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
