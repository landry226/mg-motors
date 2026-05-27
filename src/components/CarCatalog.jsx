import { useState } from 'react'
import './CarCatalog.css'

export default function CarCatalog({ userEmail, onLogout }) {
  const [selectedCar, setSelectedCar] = useState(null)

  const cars = [
    {
      id: 1,
      name: 'MG RX8',
      price: '$45,000',
      image: '🏎️',
      description: 'Luxe suprême avec technologie avancée',
      features: ['Moteur 2.0L Turbo', '258 ch', 'Transmission automatique 8 vitesses', 'Intérieur cuir premium']
    },
    {
      id: 2,
      name: 'MG MG7',
      price: '$38,000',
      image: '🚗',
      description: 'Élégance et performance combinées',
      features: ['Moteur 1.5L Turbo', '197 ch', 'Traction avant', 'Toit panoramique']
    },
    {
      id: 3,
      name: 'MG HS',
      price: '$42,000',
      image: '🚙',
      description: 'SUV haut de gamme pour toute la famille',
      features: ['Moteur 1.8L Turbo', '233 ch', '4 roues motrices', 'Capacité 7 places']
    },
    {
      id: 4,
      name: 'MG ZS EV',
      price: '$35,000',
      image: '⚡',
      description: 'Électrique premium et écologique',
      features: ['100% Électrique', '450 km autonomie', 'Recharge rapide', 'Système ADAS complet']
    },
    {
      id: 5,
      name: 'MG 5',
      price: '$28,000',
      image: '💎',
      description: 'Berline sport pour clients VIP',
      features: ['Moteur 1.5L Turbo', '169 ch', 'Boîte CVT', 'Intérieur premium']
    },
    {
      id: 6,
      name: 'MG GT',
      price: '$48,000',
      image: '👑',
      description: 'Coupé sportif d\'exception',
      features: ['Moteur 2.0L Turbo', '300 ch', '0-100 km/h en 6.8s', 'Suspension sport']
    }
  ]

  return (
    <div className="catalog-container">
      <div className="header">
        <div className="header-left">
          <h1>MG Motors</h1>
          <p className="user-email">Connecté: {userEmail}</p>
        </div>
        <button onClick={onLogout} className="logout-btn">
          Déconnexion
        </button>
      </div>

      <div className="hero-section">
        <h2>Collection Exclusive</h2>
        <p>Découvrez nos véhicules premium</p>
      </div>

      <div className="cars-grid">
        {cars.map(car => (
          <div key={car.id} className="car-card" onClick={() => setSelectedCar(car)}>
            <div className="car-emoji">{car.image}</div>
            <h3>{car.name}</h3>
            <p className="price">{car.price}</p>
            <p className="desc-short">{car.description}</p>
            <button className="details-btn">Voir détails</button>
          </div>
        ))}
      </div>

      {selectedCar && (
        <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCar(null)}>✕</button>
            
            <div className="modal-content">
              <div className="modal-emoji">{selectedCar.image}</div>
              <h2>{selectedCar.name}</h2>
              <p className="modal-price">{selectedCar.price}</p>
              <p className="modal-description">{selectedCar.description}</p>

              <h4>Caractéristiques:</h4>
              <ul className="features-list">
                {selectedCar.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <div className="contact-section">
                <h4>Intéressé par ce véhicule ?</h4>
                <p>Contactez-nous pour un essai routier VIP</p>

                <div className="contact-buttons">
                  <a href="https://wa.me/22671870172" target="_blank" rel="noopener noreferrer" className="contact-btn whatsapp">
                    📞 WhatsApp
                  </a>
                  <a href="tel:+22664549499" className="contact-btn call">
                    ☎️ Appel Direct
                  </a>
                  <a href="mailto:landrytapsoba7187@gmail.com" className="contact-btn email">
                    ✉️ Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>MG Motors - Accès VIP Exclusif</p>
        <p>Pour les clients de haut standing uniquement</p>
        <div className="footer-contacts">
          <p>WhatsApp: <a href="https://wa.me/22671870172">+226 71 870 172</a></p>
          <p>Tel: <a href="tel:+22664549499">+226 64 549 499</a></p>
          <p>Email: <a href="mailto:landrytapsoba7187@gmail.com">landrytapsoba7187@gmail.com</a></p>
        </div>
      </footer>
    </div>
  )
}
