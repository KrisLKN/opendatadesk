import { SITE } from '../layout.mjs';

export default {
  path: 'onboarding',
  section: 'onboarding',
  title: `Configurer votre espace de travail | ${SITE}`,
  description: 'Quatre questions rapides et facultatives pour configurer votre espace de travail gratuit. Vos réponses restent sur cet appareil.',
  scripts: ['assets/js/onboarding.js'],
  body: () => `
<section class="onb">
  <div class="onb-progress"><span data-step-label>Étape 1 sur 3</span><span class="onb-track" data-track></span></div>
  <div class="onb-card" data-onb></div>
  <p class="onb-privacy">Vos réponses restent uniquement dans ce navigateur. ${SITE} n’a ni serveur ni compte — rien de ce que vous choisissez ici n’est envoyé.</p>
</section>`,
};
