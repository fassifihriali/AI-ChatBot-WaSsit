import { useState } from 'react';

function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSmoothScroll = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-top">
        Royaume du Maroc - Portail National des Services Administratifs
        المملكة المغربية - البوابة الوطنية للخدمات الإدارية
      </div>
      <div className="header-container">
        <a
          href="#accueil"
          className="header-logo"
          onClick={(e) => handleSmoothScroll(e, 'accueil')}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              flexDirection: 'row-reverse',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src="/logo_Wassit.png"
                alt="Logo WaSsit"
                style={{ height: '60px', objectFit: 'contain' }}
              />
            </div>

            {/* Texte à gauche */}
            <div>
              <div
                style={{
                  fontSize: '30px',
                  fontWeight: 'bold',
                  color: '#333',
                  fontFamily: 'Arial, sans-serif',
                }}
              >
                وسيط
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: '#4CAF50',
                  fontStyle: 'italic',
                }}
              >
                WaSsiT.ma
              </div>
            </div>
          </div>
        </a>

        {/* Menu burger pour mobile */}
        <button
          className="nav-toggle sm:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            display: 'none',
            flexDirection: 'column',
            gap: '4px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '10px',
          }}
        >
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: '#333',
              transition: 'all 0.3s',
            }}
          ></span>
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: '#333',
              transition: 'all 0.3s',
            }}
          ></span>
          <span
            style={{
              width: '25px',
              height: '3px',
              backgroundColor: '#333',
              transition: 'all 0.3s',
            }}
          ></span>
        </button>

        {/* Navigation centrale */}
        <nav
          className={`nav ${isMobileMenuOpen ? 'open' : ''}`}
          style={{
            display: 'flex',
            gap: '30px',
            alignItems: 'center',
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <a
            href="#accueil"
            onClick={(e) => handleSmoothScroll(e, 'accueil')}
            style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '16px',
              fontWeight: '500',
              padding: '10px 15px',
              borderRadius: '5px',
              transition: 'all 0.3s',
            }}
          >
            Accueil
          </a>
          <a
            href="#services"
            onClick={(e) => handleSmoothScroll(e, 'services')}
            style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '16px',
              fontWeight: '500',
              padding: '10px 15px',
              borderRadius: '5px',
              transition: 'all 0.3s',
            }}
          >
            Service
          </a>
          <a
            href="#categories"
            onClick={(e) => handleSmoothScroll(e, 'categories')}
            style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '16px',
              fontWeight: '500',
              padding: '10px 15px',
              borderRadius: '5px',
              transition: 'all 0.3s',
            }}
          >
            Categories
          </a>
          <a
            href="contact/Aide"
            onClick={(e) => handleSmoothScroll(e, 'contact/Aide')}
            style={{
              textDecoration: 'none',
              color: '#333',
              fontSize: '16px',
              fontWeight: '500',
              padding: '10px 15px',
              borderRadius: '5px',
              transition: 'all 0.3s',
            }}
          >
            Contact/Aide
          </a>
        </nav>

        {/* Logos officiels à droite */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img
            src="/logo-add.png"
            alt="Agence de Développement Digital"
            style={{ height: '70px' }}
          />
          <img
            src="/royaume-maroc.png"
            alt="Royaume du Maroc"
            style={{ height: '70px' }}
          />
          <img
            src="/texte-royaume.png"
            alt="Texte Royaume du Maroc"
            style={{ height: '90px' }}
          />
        </div>
      </div>

      <style jsx>{`
        .header {
          background: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-top {
          background: #f8f9fa;
          text-align: center;
          padding: 8px;
          font-size: 14px;
          color: #666;
          border-bottom: 1px solid #e0e0e0;
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 15px 30px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .header-logo {
          text-decoration: none;
        }

        .nav a:hover {
          background-color: #f0f0f0 !important;
        }

        .nav a:last-child:hover {
          background-color: #45a049 !important;
        }

        @media (max-width: 768px) {
          .nav-toggle {
            display: flex !important;
          }

          .nav {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          }

          .nav.open {
            display: flex;
          }

          .nav a {
            margin: 5px 0;
            text-align: center;
          }

          .header-container > div:last-child {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}

export default Header;
