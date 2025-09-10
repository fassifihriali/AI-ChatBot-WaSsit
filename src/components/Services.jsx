function Services({ openModal }) {
  const services = [
    { id: 'cin', icon: '🆔', title: 'Carte Nationale d\'Identité', desc: 'Demande, renouvellement et suivi' },
    { id: 'passeport', icon: '📘', title: 'Passeport', desc: 'Demande et suivi de dossier' },
    { id: 'etat-civil', icon: '📋', title: 'État Civil', desc: 'Actes de naissance, mariage, etc.' },
    { id: 'permis', icon: '🚗', title: 'Permis de Conduire', desc: 'Demande et renouvellement' },
    { id: 'foncier', icon: '🏠', title: 'Services Fonciers', desc: 'Certificats, inscriptions, etc.' },
    { id: 'fiscale', icon: '💰', title: 'Services Fiscaux', desc: 'Déclarations, attestations, etc.' }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <h2>Services Principaux</h2>
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              onClick={() => openModal(service.id)}
              className="service-card"
            >
              <span>{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;