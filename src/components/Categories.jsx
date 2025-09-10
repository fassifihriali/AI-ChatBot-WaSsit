function Categories() {
  const categories = [
    { icon: '👥', title: 'Particuliers', count: '245 services' },
    { icon: '🏢', title: 'Entreprises', count: '156 services' },
    { icon: '🏛', title: 'Administrations', count: '89 services' },
    { icon: '⚖', title: 'Justice', count: '67 services' },
    { icon: '🎓', title: 'Éducation', count: '78 services' },
    { icon: '🏥', title: 'Santé', count: '92 services' }
  ];

  return (
    <section id="categories" className="categories">
      <div className="categories-container">
        <h2>Catégories de Services</h2>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div
              key={index}
              className="category-card"
            >
              <span>{category.icon}</span>
              <h4>{category.title}</h4>
              <p>{category.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;