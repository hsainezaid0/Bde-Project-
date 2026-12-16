'use strict';

// Version de démonstration : identifiants par défaut, messages gardés
// dans le navigateur (localStorage).
const IDENTIFIANT = 'admin';
const MOT_DE_PASSE = 'admin';
const CLE_MESSAGES = 'bde-messages';
const CLE_EXEMPLES = 'bde-exemples'; // évite de remettre les exemples supprimés
const CLE_SESSION = 'bde-admin';

const ECRANS = ['ecran-connexion', 'ecran-messages'];
const $ = (id) => document.getElementById(id);

const LIBELLES_TYPE = {
  probleme: 'Problème',
  idee: "Idée d'event",
  avis: 'Avis',
  candidature: 'Candidature'
};
const LIBELLES_CONCERNE = {
  Campus: 'Campus',
  Professeur: 'Professeur',
  Direction: 'Direction',
  Autre: 'Autre'
};
const formatDate = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
});

let messages = [];
let typeFiltre = ''; // '' = tous les types

// Exemples affichés au premier lancement
const MESSAGES_DEMO = [
  {
    id: 'd1', created_at: new Date(Date.now() - 2 * 3600e3).toISOString(),
    type: 'probleme', concerne: 'Campus', filiere: 'Génie Civil', annee: '2e année',
    anonyme: true, nom: null, contact: null, note: null, statut: 'nouveau',
    message: "Exemple : la clim de la salle B12 ne marche plus depuis deux semaines, on a cours dedans tous les après-midis."
  },
  {
    id: 'd2', created_at: new Date(Date.now() - 26 * 3600e3).toISOString(),
    type: 'idee', concerne: null, filiere: 'Ingénierie Informatique et Réseaux', annee: '3e année',
    anonyme: false, nom: 'Exemple Prénom', contact: 'exemple@mail.com', note: 5, statut: 'lu',
    message: "Exemple : un tournoi de FIFA entre filières pendant la pause de midi, avec un écran dans le hall."
  },
  {
    id: 'd3', created_at: new Date(Date.now() - 3 * 86400e3).toISOString(),
    type: 'avis', concerne: null, filiere: 'Génie Industriel', annee: '1re année',
    anonyme: false, nom: null, contact: null, note: 4, statut: 'traite',
    message: "Exemple : le site est clair. Ce serait bien d'avoir les dates des events dès qu'elles sont fixées."
  }
];

/* Outils d'affichage */

function montrer(idEcran) {
  ECRANS.forEach((id) => { $(id).hidden = id !== idEcran; });
  $('btn-deconnexion').hidden = idEcran !== 'ecran-messages';
  // Pas de focus sur la recherche : elle ouvrirait le clavier sur téléphone
  const premierChamp = idEcran === 'ecran-messages' ? null : $(idEcran).querySelector('input');
  if (premierChamp) premierChamp.focus();
}

function erreur(idZone, texte) {
  const zone = $(idZone);
  zone.textContent = texte || '';
  zone.hidden = !texte;
}

// Crée un élément avec du texte : jamais d'innerHTML avec les messages
// des étudiants, pour qu'aucun code glissé dans un message ne s'exécute.
function el(tag, classe, texte) {
  const noeud = document.createElement(tag);
  if (classe) noeud.className = classe;
  if (texte !== undefined && texte !== null) noeud.textContent = texte;
  return noeud;
}

function icone(nom) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#${nom}`);
  svg.appendChild(use);
  return svg;
}

/* Connexion */

$('form-connexion').addEventListener('submit', (e) => {
  e.preventDefault();
  if ($('identifiant').value.trim() !== IDENTIFIANT || $('mdp').value !== MOT_DE_PASSE) {
    erreur('erreur-connexion', 'Identifiant ou mot de passe incorrect.');
    return;
  }
  erreur('erreur-connexion');
  e.target.reset();
  sessionStorage.setItem(CLE_SESSION, 'oui');
  ouvrirMessages();
});

function ouvrirMessages() {
  montrer('ecran-messages');
  chargerMessages();
}

/* Messages */

function enregistrer() {
  localStorage.setItem(CLE_MESSAGES, JSON.stringify(messages));
}

// Les messages envoyés depuis le site s'ajoutent aux exemples
function chargerMessages() {
  messages = JSON.parse(localStorage.getItem(CLE_MESSAGES) || 'null') || [];
  if (!localStorage.getItem(CLE_EXEMPLES)) {
    messages = [...messages, ...MESSAGES_DEMO];
    localStorage.setItem(CLE_EXEMPLES, 'oui');
    enregistrer();
  }
  messages.sort((a, b) => b.created_at.localeCompare(a.created_at));
  afficherMessages();
}

function messagesFiltres() {
  const statut = ongletActif().statut;
  const texte = $('filtre-texte').value.trim().toLowerCase();
  return messages.filter((m) => {
    if (typeFiltre && m.type !== typeFiltre) return false;
    if (statut && m.statut !== statut) return false;
    if (!texte) return true;
    return [m.message, m.nom, m.contact, m.filiere, m.annee, m.concerne]
      .some((v) => v && v.toLowerCase().includes(texte));
  });
}

function afficherStats() {
  const notes = messages.map((m) => m.note).filter(Boolean);
  $('stat-total').textContent = messages.length;
  $('stat-nouveaux').textContent = messages.filter((m) => m.statut === 'nouveau').length;
  $('stat-problemes').textContent = messages.filter((m) => m.type === 'probleme').length;
  $('stat-note').textContent = notes.length
    ? (notes.reduce((a, b) => a + b, 0) / notes.length).toFixed(1).replace('.', ',') + '/5'
    : '-';
}

function carteMessage(m) {
  const li = el('li', `msg${m.statut === 'nouveau' ? ' msg--nouveau' : ''}`);

  const tete = el('div', 'msg__tete');
  tete.append(el('span', `msg__type msg__type--${m.type}`, LIBELLES_TYPE[m.type] || m.type));
  if (m.concerne) tete.append(el('span', 'msg__concerne', LIBELLES_CONCERNE[m.concerne] || m.concerne));
  tete.append(el('span', 'msg__date', formatDate.format(new Date(m.created_at))));
  li.append(tete);

  li.append(el('p', 'msg__corps', m.message));

  const meta = el('p', 'msg__meta');
  const ligne = (label, valeur) => {
    const span = el('span');
    span.append(el('strong', null, `${label} : `), document.createTextNode(valeur));
    meta.append(span);
  };
  ligne('De', m.anonyme ? 'Anonyme' : (m.nom || 'Sans nom'));
  if (m.contact) ligne('Contact', m.contact);
  ligne('Filière', `${m.filiere}, ${m.annee}`);
  if (m.note) {
    const span = el('span');
    span.append(el('strong', null, 'Note : '));
    const etoiles = el('span', 'msg__etoiles');
    etoiles.setAttribute('aria-label', `${m.note} sur 5`);
    for (let i = 0; i < m.note; i++) etoiles.append(icone('i-etoile'));
    span.append(etoiles);
    meta.append(span);
  }
  li.append(meta);

  const actions = el('div', 'msg__actions');
  [['nouveau', 'Non lu'], ['lu', 'Lu'], ['traite', 'Traité']].forEach(([valeur, libelle]) => {
    const b = el('button', 'msg__btn', libelle);
    b.type = 'button';
    b.setAttribute('aria-pressed', String(m.statut === valeur));
    b.addEventListener('click', () => changerStatut(m, valeur));
    actions.append(b);
  });
  const suppr = el('button', 'msg__btn msg__btn--suppr');
  suppr.type = 'button';
  suppr.append(icone('i-poubelle'), document.createTextNode('Supprimer'));
  suppr.addEventListener('click', () => supprimer(m));
  actions.append(suppr);
  li.append(actions);

  return li;
}

// Pages du menu, une adresse par statut (#non-lus, #lus...)
const ONGLETS = [
  { id: 'non-lus', statut: 'nouveau', titre: 'Messages non lus', vide: 'Tout est lu, rien en attente.' },
  { id: 'lus', statut: 'lu', titre: 'Messages lus', vide: 'Aucun message lu pour l\'instant.' },
  { id: 'traites', statut: 'traite', titre: 'Messages traités', vide: 'Aucun message traité pour l\'instant.' },
  { id: 'tous', statut: '', titre: 'Tous les messages', vide: 'Aucun message pour l\'instant.' }
];

function ongletActif() {
  const id = location.hash.slice(1);
  return ONGLETS.find((o) => o.id === id) || ONGLETS[0];
}

function afficherOnglets() {
  const actif = ongletActif();
  document.querySelectorAll('.admin-onglet').forEach((lien) => {
    const onglet = ONGLETS.find((o) => o.id === lien.dataset.onglet);
    const estActif = onglet === actif;
    lien.classList.toggle('is-active', estActif);
    if (estActif) lien.setAttribute('aria-current', 'page');
    else lien.removeAttribute('aria-current');
    const n = onglet.statut ? messages.filter((m) => m.statut === onglet.statut).length : messages.length;
    lien.querySelector('.admin-onglet__compte').textContent = n;
  });
}

function afficherMessages() {
  afficherStats();
  afficherOnglets();
  const onglet = ongletActif();
  $('titre-messages').textContent = onglet.titre;
  const visibles = messagesFiltres();
  $('liste-messages').replaceChildren(...visibles.map(carteMessage));
  $('liste-vide').hidden = visibles.length > 0;
  const vide = $('liste-vide-texte');
  const filtresActifs = typeFiltre || $('filtre-texte').value.trim();
  if (!messages.length) {
    vide.textContent = 'Aucun message pour l\'instant.';
  } else {
    vide.textContent = filtresActifs ? 'Aucun message pour ces filtres.' : onglet.vide;
  }
}

window.addEventListener('hashchange', () => {
  if ($('ecran-messages').hidden) return;
  afficherMessages();
  $('titre-messages').scrollIntoView({ block: 'start' });
});

function changerStatut(m, statut) {
  if (m.statut === statut) return;
  m.statut = statut;
  enregistrer();
  afficherMessages();
}

function supprimer(m) {
  if (!window.confirm('Supprimer définitivement ce message ?')) return;
  messages = messages.filter((x) => x.id !== m.id);
  enregistrer();
  afficherMessages();
}

$('filtre-texte').addEventListener('input', afficherMessages);
document.querySelectorAll('.admin-type').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    typeFiltre = bouton.dataset.type;
    document.querySelectorAll('.admin-type').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === bouton));
    });
    afficherMessages();
  });
});
$('btn-actualiser').addEventListener('click', chargerMessages);

$('btn-deconnexion').addEventListener('click', () => {
  sessionStorage.removeItem(CLE_SESSION);
  montrer('ecran-connexion');
});

if (sessionStorage.getItem(CLE_SESSION)) ouvrirMessages();
else montrer('ecran-connexion');
