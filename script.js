'use strict';

// Indique au CSS que le JS est actif (active les animations d'apparition)
document.documentElement.classList.add('js');

const MOUVEMENT_REDUIT = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Événements, affichés dans l'ordre du tableau.
   categorie : sport | culture | soiree | social | carriere */

// Photos : Unsplash
const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const EVENEMENTS = [
  {
    titre: "Journée d'intégration",
    lieu: 'Campus EMSI Fès',
    categorie: 'soiree',
    description: "Jeux par équipes, chasse au trésor dans le campus et soirée pour accueillir les premières années.",
    image: unsplash('1647188098588-0a1f1a13732d')
  },
  {
    titre: 'Visite guidée de Fès el-Bali',
    lieu: 'Départ Bab Boujloud',
    categorie: 'culture',
    description: "Tanneries Chouara, Quaraouiyine, médersa Bou Inania. Avec un guide, et un msemen à la pause.",
    image: unsplash('1753359001633-079ae47f5c80')
  },
  {
    titre: 'Collecte de don du sang',
    lieu: 'Hall principal du campus',
    categorie: 'social',
    description: "En partenariat avec le Centre régional de transfusion sanguine de Fès. Une poche, trois vies.",
    image: unsplash('1615461066159-fea0960485d5')
  },
  {
    titre: 'Tournoi de futsal inter-filières',
    lieu: 'Complexe sportif, Fès',
    categorie: 'sport',
    description: "Huit équipes, une coupe, et beaucoup trop de trash talk sur le groupe WhatsApp.",
    image: unsplash('1676444920926-c8a084ec4003')
  },
  {
    titre: 'Opération Dfa : collecte de vêtements chauds',
    lieu: 'Stand BDE, hall du campus',
    categorie: 'social',
    description: "Ramène couvertures, pulls et chaussures en bon état. On les distribue dans des douars près de Sefrou avant les grands froids.",
    image: unsplash('1604176354204-9268737828e4')
  },
  {
    titre: 'Talk : décrocher son stage de PFE',
    lieu: 'Amphithéâtre du campus',
    categorie: 'carriere',
    description: "Des lauréats EMSI racontent comment ils ont trouvé leur PFE. CV, LinkedIn, entretiens, les vraies questions.",
    image: unsplash('1587825140708-dfaf72ae4b04')
  },
  {
    titre: 'Sortie neige à Ifrane et Michlifen',
    lieu: 'Départ devant le campus',
    categorie: 'sport',
    description: "Bus aller-retour, luge à Michlifen, déjeuner à Ifrane. Places limitées, inscription au stand BDE.",
    image: unsplash('1612753353714-948d1957632e')
  },
  {
    titre: 'Couffins de Ramadan',
    lieu: 'Campus EMSI Fès',
    categorie: 'social',
    description: "On prépare et on distribue des paniers pour des familles de Fès. On a besoin de bras et de dons.",
    image: unsplash('1593113616828-6f22bca04804')
  },
  {
    titre: 'Iftar collectif',
    lieu: 'Cour du campus',
    categorie: 'social',
    description: "Harira, chebakia et dattes pour tout le monde. Étudiants, profs et personnel du campus.",
    image: unsplash('1679493419304-05a18073dc6a')
  },
  {
    titre: 'Forum Entreprises EMSI Fès',
    lieu: 'Campus EMSI Fès',
    categorie: 'carriere',
    description: "Stands d'entreprises de la région, offres de stage et relecture de CV en direct. Viens avec ton CV imprimé.",
    image: unsplash('1521791136064-7986c2920216')
  },
  {
    titre: 'Hackathon 24h',
    lieu: 'Salles informatiques du campus',
    categorie: 'carriere',
    description: "Équipes de 3 à 5, un thème donné le matin même, un jury de pros. Pizza et café offerts toute la nuit.",
    image: unsplash('1631350397792-8e0c2de5b637')
  },
  {
    titre: 'Tournoi de basket 3x3',
    lieu: 'Terrain de sport, Fès',
    categorie: 'sport',
    description: "Format rapide, matchs de 10 minutes. Équipes mixtes bienvenues.",
    image: unsplash('1519684093736-61f49e250672')
  },
  {
    titre: 'Journée des cultures',
    lieu: 'Campus EMSI Fès',
    categorie: 'culture',
    description: "Chaque filière tient un stand : cuisine, musique, tenues des régions du Maroc. Le meilleur stand gagne un prix.",
    image: unsplash('1758745464235-ccb8c1253074')
  },
  {
    titre: "Gala de fin d'année",
    lieu: 'Fès',
    categorie: 'soiree',
    description: "La soirée qui clôt l'année, avec un hommage aux lauréats. Tenue de soirée exigée, billets en vente au stand BDE.",
    image: unsplash('1768508950719-4d76978fdf44')
  }
];

const CATEGORIES = {
  sport: 'Sport',
  culture: 'Culture',
  soiree: 'Soirée',
  social: 'Social',
  carriere: 'Carrière'
};

/* Outils */

// Échappe le texte avant de l'injecter dans le HTML
function echapper(texte) {
  return String(texte)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    // Espace insécable avant : ; ! ? (typographie française, évite un ":" seul en début de ligne)
    .replace(/ ([:;!?])/g, '&nbsp;$1');
}

/* Images manquantes */
function surveillerImage(img) {
  const conteneur = img.closest('.media');
  if (!conteneur) return;

  const marquerVide = () => conteneur.classList.add('media--vide');
  const marquerOk = () => conteneur.classList.remove('media--vide');

  if (img.complete) {
    if (img.naturalWidth === 0) marquerVide();
  }
  img.addEventListener('error', marquerVide);
  img.addEventListener('load', marquerOk);
}

document.querySelectorAll('.media img').forEach(surveillerImage);

/* Header et lien actif */
const header = document.querySelector('.site-header');
// Ombre sous le header après un peu de défilement
function majHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}
window.addEventListener('scroll', majHeader, { passive: true });
majHeader();

// Met en surbrillance le lien de la section visible
// (menu ordinateur + barre d'onglets du mobile, via data-sections)
const liensNav = document.querySelectorAll('.nav__liste a[href^="#"], .tabbar a');
const observateurSections = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (!entree.isIntersecting) return;
    const id = entree.target.id;
    liensNav.forEach((lien) => {
      const sections = lien.dataset.sections ? lien.dataset.sections.split(' ') : [lien.getAttribute('href').slice(1)];
      const actif = sections.includes(id);
      lien.classList.toggle('is-active', actif);
      if (actif) lien.setAttribute('aria-current', 'location');
      else lien.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach((s) => observateurSections.observe(s));

/* Apparitions au scroll + compteurs */
const observateurReveal = new IntersectionObserver((entrees, obs) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add('is-visible');
      obs.unobserve(entree.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

function observerReveal(racine = document) {
  racine.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observateurReveal.observe(el));
}
observerReveal();

// Compteurs des chiffres clés : de 0 à la valeur cible
function animerCompteur(el) {
  const cible = Number(el.dataset.cible);
  const suffixe = el.dataset.suffixe || '';
  if (MOUVEMENT_REDUIT) {
    el.textContent = cible.toLocaleString('fr-FR') + suffixe;
    return;
  }
  const duree = 1200;
  const debut = performance.now();

  function etape(maintenant) {
    const progression = Math.min((maintenant - debut) / duree, 1);
    const adouci = 1 - Math.pow(1 - progression, 3); // ralentit à la fin
    el.textContent = Math.round(cible * adouci).toLocaleString('fr-FR') + suffixe;
    if (progression < 1) requestAnimationFrame(etape);
  }
  requestAnimationFrame(etape);
}

const observateurCompteurs = new IntersectionObserver((entrees, obs) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      animerCompteur(entree.target);
      obs.unobserve(entree.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stat__nombre').forEach((el) => observateurCompteurs.observe(el));

/* Événements */
const listeProgramme = document.getElementById('liste-programme');
let filtreActif = 'tous';

// Icône affichée sur le visuel de chaque catégorie
const ICONES_CATEGORIE = {
  sport: 'i-ballon',
  culture: 'i-bab',
  soiree: 'i-ticket',
  social: 'i-coeur',
  carriere: 'i-mallette'
};

// Construit le HTML d'une carte événement
function carteEvenement(ev) {
  const libelleCat = CATEGORIES[ev.categorie] || ev.categorie;
  const icone = ICONES_CATEGORIE[ev.categorie] || 'i-etincelle';

  return `
    <article class="event-card reveal" data-categorie="${echapper(ev.categorie)}">
      <div class="event-card__visuel event-card__visuel--${echapper(ev.categorie)}">
        <svg class="icon event-card__icone" aria-hidden="true"><use href="#${icone}"/></svg>
        <div class="media event-card__media">
          <img src="${echapper(ev.image)}" alt="Visuel de l'activité ${echapper(ev.titre)}" loading="lazy" width="800" height="500">
        </div>
      </div>
      <span class="tag tag--${echapper(ev.categorie)}">${echapper(libelleCat)}</span>
      <div class="event-card__corps">
        <h4>${echapper(ev.titre)}</h4>
        <p class="event-card__info">
          <svg class="icon" aria-hidden="true"><use href="#i-lieu"/></svg>
          ${echapper(ev.lieu)}
        </p>
        <p class="event-card__desc">${echapper(ev.description)}</p>
      </div>
    </article>`;
}

function afficherEvenements() {
  listeProgramme.innerHTML = EVENEMENTS.map(carteEvenement).join('');
  listeProgramme.querySelectorAll('.media img').forEach(surveillerImage);
  observerReveal(listeProgramme);
  appliquerFiltre();
}

// Affiche/masque les cartes selon la catégorie choisie
function appliquerFiltre() {
  let visibles = 0;
  listeProgramme.querySelectorAll('.event-card').forEach((carte) => {
    const ok = filtreActif === 'tous' || carte.dataset.categorie === filtreActif;
    carte.hidden = !ok;
    if (ok) {
      visibles++;
      carte.classList.add('is-visible'); // évite une carte invisible après filtrage
    }
  });
  document.getElementById('vide-programme').hidden = visibles > 0;
  document.getElementById('compteur-programme').textContent = `(${visibles})`;
}

document.querySelectorAll('.filtre').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    filtreActif = bouton.dataset.filtre;
    document.querySelectorAll('.filtre').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === bouton));
    });
    appliquerFiltre();
  });
});

afficherEvenements();

/* Boîte à idées */

// Enregistre le message dans le navigateur, lu ensuite par admin.html
function enregistrerMessage() {
  const anonyme = champs.anonyme.checked;
  const type = typeChoisi();
  const messages = JSON.parse(localStorage.getItem('bde-messages') || '[]');
  messages.unshift({
    id: `m${Date.now()}`,
    created_at: new Date().toISOString(),
    type,
    concerne: type === 'probleme' ? champs.concerne.value : null,
    filiere: champs.filiere.value,
    annee: champs.annee.value,
    anonyme,
    nom: anonyme ? null : (champs.nom.value.trim() || null),
    contact: anonyme ? null : (champs.contact.value.trim() || null),
    message: champs.message.value.trim(),
    note: noteChoisie() || null,
    statut: 'nouveau'
  });
  localStorage.setItem('bde-messages', JSON.stringify(messages));
}

const form = document.getElementById('form-idees');
const merci = document.getElementById('merci');
const champs = {
  anonyme: document.getElementById('anonyme'),
  nom: document.getElementById('nom'),
  contact: document.getElementById('contact'),
  filiere: document.getElementById('filiere'),
  annee: document.getElementById('annee'),
  message: document.getElementById('message'),
  concerne: document.getElementById('concerne'),
  gotcha: document.getElementById('gotcha')
};
const groupeType = document.getElementById('groupe-type');
const groupeNote = document.getElementById('groupe-note');
const resume = document.getElementById('form-resume');
const erreurEnvoi = document.getElementById('erreur-envoi');
let tentativeFaite = false; // on revalide en direct après le premier envoi raté

const PLACEHOLDER_DEFAUT = document.getElementById('message').placeholder;
const PLACEHOLDERS = {
  avis: "Ce qui t'a plu ou pas, sur un event précis ou sur le BDE en général.",
  idee: "Décris l'idée et pourquoi elle marcherait au campus. Même à moitié réfléchie, elle nous intéresse.",
  probleme: "Explique ce qui se passe : où, depuis quand, qui est concerné et ce que tu attends."
};

// Aide plus précise selon ce que concerne le problème signalé
const PLACEHOLDERS_PROBLEME = {
  Campus: "Ex. : la clim de la salle B12 est en panne depuis deux semaines, il fait 35 °C en TD.",
  Professeur: "Décris les faits (cours, date, ce qui s'est passé) sans insulte ni accusation gratuite.",
  Direction: "Explique la décision ou la démarche qui pose problème et ce que tu voudrais voir changer.",
  Autre: PLACEHOLDERS.probleme
};

const LIBELLES_NOTE = ['Pas encore noté', 'Bof, vraiment', 'Peut mieux faire', 'Correct', 'Bien', 'Au top'];

const typeChoisi = () => form.querySelector('input[name="type"]:checked')?.value || '';
const noteChoisie = () => Number(form.querySelector('input[name="note"]:checked')?.value || 0);

// Mode anonyme : désactive nom et contact
function majAnonyme() {
  const anonyme = champs.anonyme.checked;
  [champs.nom, champs.contact].forEach((c) => {
    c.disabled = anonyme;
    if (anonyme) c.value = '';
  });
  if (tentativeFaite) valider();
}
champs.anonyme.addEventListener('change', majAnonyme);

// Type de message : adapte le placeholder et la note
function majType() {
  const type = typeChoisi();
  const estProbleme = type === 'probleme';
  document.getElementById('bloc-concerne').hidden = !estProbleme;
  if (!estProbleme) champs.concerne.value = '';
  const aide = estProbleme && PLACEHOLDERS_PROBLEME[champs.concerne.value];
  champs.message.placeholder = aide || PLACEHOLDERS[type] || PLACEHOLDER_DEFAUT;
  document.getElementById('note-statut').textContent = type === 'avis' ? '(obligatoire pour un avis)' : '(optionnel)';
  if (tentativeFaite) valider();
}
form.querySelectorAll('input[name="type"]').forEach((r) => r.addEventListener('change', majType));

// Liens "Proposer une idée" : présélectionnent le type
document.querySelectorAll('[data-type-message]').forEach((lien) => {
  lien.addEventListener('click', () => {
    const radio = form.querySelector(`input[name="type"][value="${lien.dataset.typeMessage}"]`);
    if (radio) {
      radio.checked = true;
      majType();
    }
  });
});

// Compteur de caractères
const compteurMessage = document.getElementById('compteur-message');
champs.message.addEventListener('input', () => {
  compteurMessage.textContent = champs.message.value.length;
  if (tentativeFaite) valider();
});

// Étoiles : surbrillance au survol et à la sélection
const labelsEtoiles = Array.from(form.querySelectorAll('.etoiles label'));
const texteNote = document.getElementById('note-texte');

function allumerEtoiles(n) {
  labelsEtoiles.forEach((label, i) => label.classList.toggle('is-on', i < n));
}

labelsEtoiles.forEach((label, i) => {
  label.addEventListener('mouseenter', () => allumerEtoiles(i + 1));
  label.addEventListener('mouseleave', () => allumerEtoiles(noteChoisie()));
});

form.querySelectorAll('input[name="note"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    const n = noteChoisie();
    allumerEtoiles(n);
    texteNote.textContent = `${n}/5 · ${LIBELLES_NOTE[n]}`;
    if (tentativeFaite) valider();
  });
});

// Revalidation des listes déroulantes et des champs texte
champs.concerne.addEventListener('change', majType);

[champs.filiere, champs.annee, champs.nom, champs.contact].forEach((c) => {
  c.addEventListener('input', () => { if (tentativeFaite) valider(); });
});

// Règles de validation
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const REGEX_TEL_MAROC = /^(\+212|00212|0)[5-7]\d{8}$/;

function valider() {
  const erreurs = [];
  const type = typeChoisi();
  const anonyme = champs.anonyme.checked;
  const nom = champs.nom.value.trim();
  const contact = champs.contact.value.trim();
  const message = champs.message.value.trim();

  if (!anonyme && nom && nom.length < 2) {
    erreurs.push({ cle: 'nom', el: champs.nom, msg: 'Ce nom est un peu court.' });
  }

  if (!anonyme && contact) {
    const tel = contact.replace(/[\s.-]/g, '');
    if (!REGEX_EMAIL.test(contact) && !REGEX_TEL_MAROC.test(tel)) {
      erreurs.push({ cle: 'contact', el: champs.contact, msg: 'Mets un email valide ou un numéro marocain (06, 07 ou +212).' });
    }
  }

  if (!champs.filiere.value) erreurs.push({ cle: 'filiere', el: champs.filiere, msg: 'Choisis ta filière.' });
  if (!champs.annee.value) erreurs.push({ cle: 'annee', el: champs.annee, msg: 'Choisis ton année.' });
  if (!type) erreurs.push({ cle: 'type', el: groupeType, msg: 'Choisis le type de message.' });
  if (type === 'probleme' && !champs.concerne.value) {
    erreurs.push({ cle: 'concerne', el: champs.concerne, msg: 'Dis-nous ce que concerne le problème.' });
  }

  if (message.length < 15) {
    erreurs.push({ cle: 'message', el: champs.message, msg: message ? 'Développe un peu (15 caractères minimum).' : 'Le message est vide.' });
  }

  if (type === 'avis' && !noteChoisie()) {
    erreurs.push({ cle: 'note', el: groupeNote, msg: 'Pour un avis, mets une note de 1 à 5.' });
  }

  afficherErreurs(erreurs);
  return erreurs;
}

function afficherErreurs(erreurs) {
  // On nettoie tout avant d'afficher les nouvelles erreurs
  form.querySelectorAll('.champ__erreur').forEach((p) => { p.textContent = ''; });
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));

  erreurs.forEach(({ cle, el, msg }) => {
    const zone = document.getElementById(`err-${cle}`);
    if (zone && !zone.textContent) zone.textContent = msg;
    el.setAttribute('aria-invalid', 'true');
  });

  if (erreurs.length && tentativeFaite) {
    resume.textContent = erreurs.length === 1
      ? 'Il reste 1 point à corriger.'
      : `Il reste ${erreurs.length} points à corriger.`;
    resume.hidden = false;
  } else {
    resume.hidden = true;
  }
}

// Donne le focus au premier champ en erreur
function focusPremiereErreur(erreurs) {
  const el = erreurs[0].el;
  if (el.tagName === 'FIELDSET') {
    const input = el.querySelector('input');
    if (input) input.focus();
  } else {
    el.focus();
  }
}

// Envoi
form.addEventListener('submit', (e) => {
  e.preventDefault();
  tentativeFaite = true;
  erreurEnvoi.hidden = true;

  // Robot détecté : on fait semblant que tout va bien
  if (champs.gotcha.value) {
    afficherMerci();
    return;
  }

  const erreurs = valider();
  if (erreurs.length) {
    focusPremiereErreur(erreurs);
    return;
  }

  try {
    enregistrerMessage();
    afficherMerci();
  } catch (err) {
    console.error(err);
    erreurEnvoi.hidden = false;
  }
});

// Message de confirmation, adapté au type de message
function afficherMerci() {
  const type = typeChoisi();
  const anonyme = champs.anonyme.checked;
  const textes = {
    avis: 'Merci pour ton avis, on en parlera à la prochaine réunion.',
    idee: 'Ton idée est notée. Si elle est retenue, tu la verras passer sur Insta.',
    probleme: "Signalement reçu. Le bureau l'examine et, si besoin, le remonte à l'administration."
  };
  let texte = textes[type] || 'Le bureau le lira à la prochaine réunion.';
  if (!anonyme && champs.contact.value.trim()) {
    texte += " On revient vers toi dès qu'on a une réponse.";
  }

  document.getElementById('merci-texte').textContent = texte;
  form.hidden = true;
  merci.hidden = false;
  merci.classList.remove('is-active');
  void merci.offsetWidth; // relance l'animation si on renvoie un message
  merci.classList.add('is-active');
  document.getElementById('merci-titre').focus();
}

// Bouton "Envoyer un autre message" : on remet tout à zéro
document.getElementById('btn-nouveau').addEventListener('click', () => {
  form.reset();
  tentativeFaite = false;
  afficherErreurs([]);
  majAnonyme();
  majType();
  allumerEtoiles(0);
  texteNote.textContent = LIBELLES_NOTE[0];
  compteurMessage.textContent = '0';
  merci.hidden = true;
  merci.classList.remove('is-active');
  form.hidden = false;
  champs.nom.focus();
});

/* Année dans le pied de page */
document.getElementById('annee-courante').textContent = new Date().getFullYear();
