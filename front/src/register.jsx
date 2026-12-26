import {useEffect} from 'react';
import {createRoot} from 'react-dom/client';

function RegisterPage() {
  useEffect(() => {
    const initializeLegacyInteractions = async () => {
      await import('../password-toggle.js');
      await import('../password-feedback.js');
      await import('../interface-language.js');
      await import('../register.js');
    };

    initializeLegacyInteractions().catch(error => {
      console.error('Impossible de charger les interactions d’inscription.', error);
      const message = document.getElementById('register-message');
      message.textContent = 'Le formulaire n’a pas pu être initialisé. Veuillez actualiser la page.';
      message.classList.add('visible', 'error');
    });
  }, []);

  return (
    <main className="auth-layout register-layout">
      <section className="auth-showcase">
        <a className="auth-brand" href="login.html">
          <span className="auth-brand-mark">A</span>
          <span>ALBA-GEST<span className="brand-dot">.</span></span>
        </a>
        <div className="auth-showcase-copy">
          <span className="auth-eyebrow">DÉMARREZ SIMPLEMENT</span>
          <h1>Une gestion plus claire,<br /><em>dès aujourd’hui.</em></h1>
          <p>Créez l’espace de votre entreprise et commencez à travailler gratuitement dès aujourd’hui.</p>
        </div>
        <div className="auth-feature-list">
          <div>
            <span>01</span>
            <p><strong>Essai gratuit</strong><small><span id="trial-duration-label">La durée est configurée par le super administrateur.</span> Accédez à tous les modules dès la création de votre entreprise.</small></p>
          </div>
          <div>
            <span>02</span>
            <p><strong>Après l’essai</strong><small>Le super administrateur devra activer votre entreprise pour continuer.</small></p>
          </div>
        </div>
        <p className="auth-copyright">ALBERT WORK · Solution de gestion · <span data-app-version>Version en cours…</span></p>
      </section>
      <section className="register-card">
        <div className="register-brand"><span>A</span>ALBA-GEST</div>
        <h1>Créer votre entreprise</h1>
        <p>Renseignez vos informations pour démarrer votre période d’essai gratuite.</p>
        <div className="register-message" id="register-message" role="status" aria-live="polite" />
        <form id="register-form">
          <div className="register-grid">
            <label className="register-field full">
              Nom de l'entreprise
              <input name="enterprise_name" autoComplete="organization" required />
            </label>
            <label className="register-field full">
              Type d'entreprise
              <select name="activity_type" defaultValue="" required>
                <option value="" disabled>Choisir le type d'activité</option>
                <option value="pharmaceutical">Pharmaceutique</option>
                <option value="commercial">Commerce général</option>
                <option value="alimentation_boissons">Alimentation et boissons</option>
                <option value="quincaillerie">Quincaillerie</option>
                <option value="materiaux_construction">Matériaux de construction</option>
                <option value="agriculture">Agriculture</option>
                <option value="informatique_electronique">Informatique et électronique</option>
                <option value="habillement">Habillement</option>
                <option value="transport_logistique">Transport et logistique</option>
                <option value="industrie">Industrie</option>
                <option value="other">Autres secteurs</option>
              </select>
              <small>Ce secteur permet de proposer les jeux de données les plus pertinents pour votre activité. Le thème reste personnalisable dans les paramètres.</small>
            </label>
            <label className="register-field">
              Téléphone de l'entreprise
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label className="register-field">
              Adresse de l'entreprise
              <input name="address" autoComplete="street-address" />
            </label>
            <label className="register-field">
              Nom complet
              <input name="full_name" autoComplete="name" required />
            </label>
            <label className="register-field">
              Nom utilisateur
              <input name="username" autoComplete="username" required />
            </label>
            <label className="register-field">
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label className="register-field">
              Mot de passe
              <input
                name="password"
                type="password"
                minLength={6}
                autoComplete="new-password"
                data-password-feedback
                required
              />
            </label>
          </div>
          <button className="register-submit">
            Créer mon entreprise et démarrer l’essai <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-form-footer">Vous avez déjà un compte ? <a href="login.html">Se connecter</a></p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('register-root')).render(<RegisterPage />);
