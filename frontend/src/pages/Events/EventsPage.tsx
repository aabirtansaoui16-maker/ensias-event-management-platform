
import { useMemo, useState } from 'react';
import './EventsPage.css';
import { mockEvents } from '../../data/mockEvents';
import type { EventCategory } from '../../types/event';

const categories = [
  'Tous',
  'Sport',
  'Culture',
  'Gaming',
  'Workshop',
  'Other',
] as const;

type Filter = typeof categories[number];

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
  }).format(new Date(`${date}T12:00:00`));
}

interface EventsPageProps {
  onSelectEvent: (eventId: number) => void;
}

export default function EventsPage({ onSelectEvent }: EventsPageProps) {

  const [activeFilter, setActiveFilter] = useState<Filter>('Tous');
  const [search, setSearch] = useState('');

  const filteredEvents = useMemo(() => {
    return mockEvents.filter((event) => {
      const matchesCategory =
        activeFilter === 'Tous' || event.category === (activeFilter as EventCategory);

      const matchesSearch =
        `${event.title} ${event.description} ${event.location}`
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);


  return (
    <div className="events-page">
      <div className="page-intro">
        <p className="eyebrow">DÉCOUVREZ LES OLYMPIADES</p>
        <h1>Événements & activités</h1>
        <p>Explorez le programme et trouvez les activités qui vous intéressent.</p>
      </div>

      <label className="event-search">
        <span>⌕</span>
        <input
          type="search"
          placeholder="Rechercher une activité..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>

      <div className="event-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-chip ${activeFilter === category ? 'selected' : ''}`}
            onClick={() => setActiveFilter(category)}
          >
            {category === 'Other' ? 'Autres' : category}
          </button>
        ))}
      </div>

      <div className="events-results-heading">
        <h2>Programme des activités</h2>
        <span>{filteredEvents.length} activités</span>
      </div>

      <div className="events-grid">
        {filteredEvents.map((event) => (
          <article className="event-card" key={event.id}>
            <div className="event-image-wrap">
              <img src={event.image} alt="" className="event-image" />
              <span className="event-category">{event.category}</span>
              {event.featured && <span className="featured-label">À découvrir</span>}
            </div>

            <div className="event-card-body">
              <div className="event-meta">
                <span>◷ {formatDate(event.date)}</span>
                <span>{event.time}</span>
              </div>

              <h3>{event.title}</h3>
              <p>{event.description}</p>

              <div className="event-card-footer">
                <span>⌖ {event.location}</span>
                <button onClick={() => onSelectEvent(event.id)}>
                  Détails <span>→</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <div className="empty-events">
          <span>⌕</span>
          <h3>Aucun événement trouvé</h3>
          <p>Essayez une autre recherche ou catégorie.</p>
        </div>
      )}

      
    </div>
  );
}
