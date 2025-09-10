import Chatbot from './Chatbot.jsx';

function Hero() {
  return (
    <section id="accueil" className="hero">
      <div className="hero-container">
        <h1>Portail National Wassit</h1>
        <p>Simplifiez vos démarches administratives en ligne---بسّطوا إجراءاتكم الإدارية عبر الإنترنت</p>
        <Chatbot />
      </div>
    </section>
  );
}

export default Hero;