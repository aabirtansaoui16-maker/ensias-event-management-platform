
import { useState } from 'react';
import './App.css';

import HomePage from './pages/Home/HomePage';
import EventsPage from './pages/Events/EventsPage';
import EventDetailsPage from './pages/EventDetails/EventDetailsPage';

import { mockEvents } from './data/mockEvents';

import MapPage from './pages/Map/MapPage';

type Tab = 'home' | 'events' | 'map' | 'catalogue' | 'friends';

const navigation: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Accueil', icon: '⌂' },
  { id: 'events', label: 'Événements', icon: '▦' },
  { id: 'map', label: 'Carte', icon: '⌖' },
  { id: 'catalogue', label: 'Catalogue', icon: '◇' },
  { id: 'friends', label: 'Amis', icon: '♧' },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  const selectedEvent = mockEvents.find(
    (event) => event.id === selectedEventId
  );

  const openEvent = (eventId: number) => {
    setSelectedEventId(eventId);
  };

  const closeEvent = () => {
    setSelectedEventId(null);
  };

  const navigate = (tab: Tab) => {
    setSelectedEventId(null);
    setActiveTab(tab);
  };

  const renderContent = () => {
    if (activeTab === 'events' && selectedEvent) {
      return (
        <EventDetailsPage
          event={selectedEvent}
          onBack={closeEvent}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return <HomePage onNavigate={(tab) => navigate(tab as Tab)} />;

      case 'events':
        return <EventsPage onSelectEvent={openEvent} />;

      case 'map':
        return <MapPage onNavigate={(tab) => navigate(tab as Tab)} />;

      case 'catalogue':
        return (
          <PagePlaceholder
            title="Catalogue"
            description="Explorez les produits, les stands et les offres disponibles."
          />
        );

      case 'friends':
        return (
          <PagePlaceholder
            title="Amis"
            description="Retrouvez vos amis et découvrez les fonctionnalités sociales."
          />
        );
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')}>
        <img
          src="/olympiades-logo.png"
          alt="Olympiades emblem"
          className="brand-logo"
        />
        <span>OLYMPIADES</span>
      </button>

        <span className="event-label">ENSIAS EVENT</span>
      </header>

      <main className="main-content">{renderContent()}</main>

      <nav className="bottom-nav" aria-label="Navigation principale">
        {navigation.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => navigate(item.id)}
            aria-current={activeTab === item.id ? 'page' : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="placeholder">
      <p className="eyebrow">OLYMPIADES ENSIAS</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <span className="coming-soon">En cours de développement</span>
    </section>
  );
}

export default App;
