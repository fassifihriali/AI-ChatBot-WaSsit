function Footer() {
  const footerSections = [
    {
      title: 'Services Populaires',
      items: [
        'Carte Nationale d\'Identité',
        'Passeport',
        'Permis de Conduire',
        'Extrait d\'Acte de Naissance'
      ]
    },
    {
      title: 'Administrations',
      items: [
        'Ministère de l\'Intérieur',
        'Ministère de la Justice',
        'Ministère des Finances',
        'Conservation Foncière'
      ]
    },
    {
      title: 'Aide & Support',
      items: [
        'Guide d\'utilisation',
        'FAQ',
        'Contactez-nous',
        'Signaler un problème'
      ]
    },
    {
      title: 'Contact/Aide',
      items: [
        '📞 080 200 0000',
        '📧 contact@Wassit.ma',
        '🌐 www.WaSsit.ma',
        '📍 Rabat, Maroc'
      ]
    }
  ];

  return (
    <footer id="contact/Aide" className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {footerSections.map((section, index) => (
            <div key={index} className="footer-section">
              <h3>{section.title}</h3>
              <ul>
                {section.items.map((item, idx) => (
                  <li key={idx}>
                    {section.title !== 'Contact/Aide' ? (
                      <a href="#">{item}</a>
                    ) : (
                      <span>{item}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          © 2025 WasSit - Royaume du Maroc. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}

export default Footer;