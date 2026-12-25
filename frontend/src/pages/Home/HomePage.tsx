
import { mockEvents } from '../../data/mockEvents';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const featuredEvents = mockEvents.filter((event) => event.featured);

  return (
    <div className="home-page">
      <section className="welcome home-welcome">
        <p className="eyebrow">ENSIAS · OLYMPIADES</p>
        <h1>Vivez les Olympiades autrement.</h1>
        <p>
          Découvrez les activités, rencontrez les participants
          et profitez pleinement de l'événement.
        </p>
        <button className="primary-button" onClick={() => onNavigate('events')}>
          Explorer les activités <span>→</span>
        </button>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">À NE PAS MANQUER</p>
            <h2>À la une</h2>
          </div>
          <button className="text-button" onClick={() => onNavigate('events')}>
            Tout voir →
          </button>
        </div>

        <div className="featured-grid">
          {featuredEvents.map((event) => (
            <button
              className="featured-card"
              key={event.id}
              onClick={() => onNavigate('events')}
            >
              <img src={event.image} alt="" />
              <span className="featured-overlay">
                <span className="featured-category">{event.category}</span>
                <strong>{event.title}</strong>
                <span>{event.time} · {event.location}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-heading">
          <div>
            <p className="eyebrow">EXPLOREZ</p>
            <h2>Tout l'événement en un seul endroit</h2>
          </div>
        </div>

        <div className="home-shortcuts">
          <button onClick={() => onNavigate('events')}>
            <span>▦</span>
            <strong>Activités</strong>
            <small>Découvrez le programme</small>
          </button>
          <button onClick={() => onNavigate('map')}>
            <span>⌖</span>
            <strong>Carte</strong>
            <small>Explorez le campus</small>
          </button>
          <button onClick={() => onNavigate('catalogue')}>
            <span>◇</span>
            <strong>Catalogue</strong>
            <small>Découvrez les stands</small>
          </button>
          <button onClick={() => onNavigate('friends')}>
            <span>♧</span>
            <strong>Communauté</strong>
            <small>Retrouvez vos amis</small>
          </button>
        </div>
      </section>
    </div>
  );
}
