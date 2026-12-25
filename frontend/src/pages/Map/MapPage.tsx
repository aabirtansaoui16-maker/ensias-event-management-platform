
import { useMemo, useState } from 'react';
import './MapPage.css';

type LocationType = 'Activité' | 'Stand';

interface MapLocation {
  id: number;
  name: string;
  type: LocationType;
  category: string;
  time: string;
  description: string;
  x: number;
  y: number;
}

const locations: MapLocation[] = [
  {
    id: 1,
    name: 'Tournoi de football',
    type: 'Activité',
    category: 'Sport',
    time: '10:00',
    description: 'Venez encourager les équipes et profiter de la compétition.',
    x: 22,
    y: 35,
  },
  {
    id: 2,
    name: 'Soirée culturelle',
    type: 'Activité',
    category: 'Culture',
    time: '18:30',
    description: 'Une célébration de la créativité et des talents étudiants.',
    x: 72,
    y: 25,
  },
  {
    id: 3,
    name: 'Zone Gaming',
    type: 'Stand',
    category: 'Gaming',
    time: 'Toute la journée',
    description: 'Découvrez les jeux et défis proposés par les exposants.',
    x: 48,
    y: 62,
  },
  {
    id: 4,
    name: 'Espace Workshop',
    type: 'Activité',
    category: 'Workshop',
    time: '14:00',
    description: 'Participez aux ateliers et découvrez de nouvelles compétences.',
    x: 78,
    y: 72,
  },
  {
    id: 5,
    name: 'Village des stands',
    type: 'Stand',
    category: 'Exposition',
    time: 'Toute la journée',
    description: 'Retrouvez les exposants et leurs présentations.',
    x: 27,
    y: 78,
  },
];

type Filter = 'Tout' | 'Activités' | 'Stands';

interface MapPageProps {
  onNavigate: (tab: string) => void;
}

export default function MapPage({ onNavigate }: MapPageProps) {
  const [filter, setFilter] = useState<Filter>('Tout');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<number | null>(1);

  const visibleLocations = useMemo(() => {
    return locations.filter((location) => {
      const matchesFilter =
        filter === 'Tout' ||
        (filter === 'Activités' && location.type === 'Activité') ||
        (filter === 'Stands' && location.type === 'Stand');

      const matchesSearch =
        location.name.toLowerCase().includes(search.toLowerCase()) ||
        location.category.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  const selectedLocation = locations.find(
    (location) => location.id === selectedId
  );

  return (
    <div className="map-page">
      <section className="map-heading">
        <p className="eyebrow">EXPLOREZ LE CAMPUS</p>
        <h1>Carte interactive</h1>
        <p>
          Retrouvez les activités et les stands des Olympiades ENSIAS.
        </p>
      </section>

      <div className="map-search">
        <span aria-hidden="true">⌕</span>
        <input
          type="search"
          placeholder="Rechercher un lieu, une activité..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Rechercher un lieu ou une activité"
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Effacer la recherche"
          >
            ×
          </button>
        )}
      </div>

      <div className="map-toolbar">
        <div className="map-filters" aria-label="Filtrer les emplacements">
          {(['Tout', 'Activités', 'Stands'] as Filter[]).map((item) => (
            <button
              type="button"
              key={item}
              className={`map-filter ${filter === item ? 'selected' : ''}`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <span className="map-count">
          {visibleLocations.length} emplacements
        </span>
      </div>

      <section className="map-layout">
        <div className="campus-map">
          <div className="map-label map-label-top">PLAN DU CAMPUS</div>

          <div className="map-road map-road-horizontal" />
          <div className="map-road map-road-vertical" />
          <div className="map-path map-path-diagonal" />

          <div className="map-building building-one">
            <span>Bâtiment A</span>
          </div>
          <div className="map-building building-two">
            <span>Bâtiment B</span>
          </div>
          <div className="map-building building-three">
            <span>Administration</span>
          </div>
          <div className="map-green green-one" />
          <div className="map-green green-two" />
          <div className="map-court">
            <span>Terrain</span>
          </div>

          {visibleLocations.map((location) => (
            <button
              type="button"
              key={location.id}
              className={`map-pin ${
                selectedId === location.id ? 'active' : ''
              } ${location.type === 'Stand' ? 'stand-pin' : ''}`}
              style={{
                left: `${location.x}%`,
                top: `${location.y}%`,
              }}
              onClick={() => setSelectedId(location.id)}
              aria-label={`Afficher ${location.name}`}
              aria-pressed={selectedId === location.id}
            >
              <span className="pin-symbol">
                {location.type === 'Stand' ? '◇' : '●'}
              </span>
            </button>
          ))}

          <div className="map-legend">
            <span><i className="legend-dot activity-dot" /> Activité</span>
            <span><i className="legend-dot stand-dot" /> Stand</span>
          </div>

          <div className="map-disclaimer">
            Plan schématique · Emplacements temporaires
          </div>
        </div>

        <aside className="map-side-panel">
          {selectedLocation ? (
            <div className="map-location-card">
              <div className="location-card-top">
                <span
                  className={`location-type ${
                    selectedLocation.type === 'Stand' ? 'stand-type' : ''
                  }`}
                >
                  {selectedLocation.type}
                </span>
                <button
                  type="button"
                  className="location-close"
                  onClick={() => setSelectedId(null)}
                  aria-label="Fermer les détails"
                >
                  ×
                </button>
              </div>

              <p className="location-category">
                {selectedLocation.category}
              </p>
              <h2>{selectedLocation.name}</h2>
              <p className="location-description">
                {selectedLocation.description}
              </p>

              <div className="location-time">
                <span>◷</span>
                {selectedLocation.time}
              </div>

              <button
                type="button"
                className="location-action"
                onClick={() => onNavigate('events')}
              >
                Explorer les événements <span>→</span>
              </button>
            </div>
          ) : (
            <div className="map-empty-selection">
              <span>⌖</span>
              <h2>Choisissez un emplacement</h2>
              <p>
                Sélectionnez un marqueur sur la carte pour afficher ses
                informations.
              </p>
            </div>
          )}

          <div className="map-location-list">
            <h3>Emplacements</h3>
            {visibleLocations.length === 0 ? (
              <p className="map-no-results">Aucun résultat trouvé.</p>
            ) : (
              visibleLocations.map((location) => (
                <button
                  type="button"
                  key={location.id}
                  className={`map-list-item ${
                    selectedId === location.id ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedId(location.id)}
                >
                  <span
                    className={`list-marker ${
                      location.type === 'Stand' ? 'stand-marker' : ''
                    }`}
                  >
                    {location.type === 'Stand' ? '◇' : '●'}
                  </span>
                  <span className="map-list-text">
                    <strong>{location.name}</strong>
                    <small>{location.category} · {location.type}</small>
                  </span>
                  <span className="map-list-arrow">›</span>
                </button>
              ))
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
