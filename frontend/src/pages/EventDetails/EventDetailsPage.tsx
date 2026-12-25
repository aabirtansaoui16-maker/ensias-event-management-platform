
import { useState } from 'react';
import './EventDetailsPage.css';
import type { Event } from '../../types/event';

interface EventDetailsPageProps {
  event: Event;
  onBack: () => void;
}

export default function EventDetailsPage({
  event,
  onBack,
}: EventDetailsPageProps) {
  const [interested, setInterested] = useState(false);

  const formattedDate = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${event.date}T12:00:00`));

  return (
    <div className="event-details-page">
      <div className="details-hero">
        <img src={event.image} alt={event.title} />

        <button className="details-back-button" onClick={onBack}>
          ← Retour aux événements
        </button>

        <div className="details-hero-overlay">
          <span className="details-category">{event.category}</span>
          <h1>{event.title}</h1>
          <p>Découvrez cette activité des Olympiades ENSIAS.</p>
        </div>
      </div>

      <div className="details-layout">
        <main className="details-main">
          <section className="details-section">
            <p className="eyebrow">À PROPOS</p>
            <h2>Présentation de l'activité</h2>
            <p className="details-description">{event.description}</p>
            <p className="details-description">
              Rejoignez les autres participants, profitez de l'ambiance
              des Olympiades et vivez une expérience inoubliable.
            </p>
          </section>

          <section className="details-section">
            <p className="eyebrow">INFORMATIONS</p>
            <h2>Tout ce qu'il faut savoir</h2>

            <div className="details-info-grid">
              <div className="details-info-card">
                <span className="details-info-icon">◷</span>
                <div>
                  <small>Date</small>
                  <strong>{formattedDate}</strong>
                </div>
              </div>

              <div className="details-info-card">
                <span className="details-info-icon">◴</span>
                <div>
                  <small>Horaire</small>
                  <strong>{event.time}</strong>
                </div>
              </div>

              <div className="details-info-card">
                <span className="details-info-icon">⌖</span>
                <div>
                  <small>Lieu</small>
                  <strong>{event.location}</strong>
                </div>
              </div>

              <div className="details-info-card">
                <span className="details-info-icon">♧</span>
                <div>
                  <small>Participants prévus</small>
                  <strong>{event.participants} personnes</strong>
                </div>
              </div>
            </div>
          </section>
        </main>

        <aside className="details-sidebar">
          <div className="participation-card">
            <span className="eyebrow">LES OLYMPIADES ENSIAS</span>
            <h3>Cette activité vous intéresse ?</h3>
            <p>
              Gardez cette activité parmi vos favoris pour la retrouver
              facilement.
            </p>

            <button
              className={`participation-button ${interested ? 'is-interested' : ''}`}
              onClick={() => setInterested(!interested)}
            >
              {interested ? '✓ Ajouté à mes favoris' : '♡ Ajouter aux favoris'}
            </button>

            <small className="prototype-note">
              Fonctionnalité de démonstration — sauvegarde locale uniquement.
            </small>
          </div>
        </aside>
      </div>
    </div>
  );
}
