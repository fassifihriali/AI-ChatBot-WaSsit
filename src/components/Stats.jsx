import { useState, useEffect, useRef } from 'react';

function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { number: isVisible ? 600 : 0, suffix: '+', label: 'Services Disponibles' },
    { number: isVisible ? 2500000 : 0, suffix: '+', label: 'Utilisateurs Actifs' },
    { number: isVisible ? 450 : 0, suffix: '+', label: 'Administrations Connectées' },
    { number: isVisible ? 98 : 0, suffix: '%', label: 'Taux de Satisfaction' }
  ];

  return (
    <section id="stats" ref={statsRef} className="stats">
      <div className="stats-container">
        <h2>Statistiques du Portail</h2>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card"
            >
              <span>{stat.number}{stat.suffix}</span>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;