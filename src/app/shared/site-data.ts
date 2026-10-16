export type Accommodation = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  description: string;
  capacity: string;
  image: string;
  alt: string;
  features: string[];
};

export const accommodations: Accommodation[] = [
  {
    slug: 'les-coquelicots',
    name: 'Les Coquelicots',
    kind: 'Gîte à Maymac',
    summary:
      'Un gîte confortable pour 6 personnes, idéal pour se retrouver au calme, au cœur de la campagne aveyronnaise.',
    description:
      'Les Coquelicots offre un cadre convivial pour profiter du paysage, des chemins de randonnée et des villages de caractère.',
    capacity: '6 personnes',
    image:
      'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200&q=85',
    alt: 'Maison en pierre entourée de verdure',
    features: ['2 chambres', 'Cuisine équipée', 'Jardin privé'],
  },
  {
    slug: 'paradis-des-oiseaux',
    name: 'Le Paradis des Oiseaux',
    kind: 'Gîte à Maymac',
    summary: 'Un gîte pour 6 personnes, ouvert sur la nature, idéal pour ralentir et respirer.',
    description:
      'Cette adresse pleine de charme mêle confort et authenticité, avec une vue douce sur les paysages du Rouergue.',
    capacity: '6 personnes',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85',
    alt: 'Façade d’une maison de campagne',
    features: ['3 chambres', 'Terrasse', 'Vue campagne'],
  },
  {
    slug: 'chambres-hotes',
    name: 'Chambres d’hôtes',
    kind: 'Chambres et table d’hôtes',
    summary:
      'Deux chambres pour 2 personnes, avec un accueil intime et convivial au cœur de la campagne.',
    description:
      'Notre terrasse et notre salle à manger sont des lieux d’échange où nous vous conseillons visites et adresses. Au petit déjeuner et au repas, découvrez les spécialités régionales : fouace, soleil d’Espalion, farçous, aligot et tripoux.',
    capacity: '2 chambres de 2 personnes',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Chambre lumineuse dans une maison d’hôtes',
    features: ['Lit 160', 'Deux lits 90', 'Table d’hôtes'],
  },
];

export const regionHighlights = [
  {
    title: 'Rodez & son musée Soulages',
    text: 'Une ville vivante, créative et gourmande à découvrir toute l’année.',
  },
  {
    title: 'Les villages de caractère',
    text: 'Conques, Estaing et Belcastel racontent l’histoire du Rouergue.',
  },
  {
    title: 'Randonnées et grands espaces',
    text: 'Des chemins pour marcher, pédaler et prendre le temps d’observer.',
  },
];

export const events = [
  {
    title: 'ROC Laissagais',
    text: 'Un rendez-vous sportif incontournable au début du mois de juin.',
  },
  {
    title: 'Trans Aubrac',
    text: 'Une belle occasion de découvrir les paysages de l’Aubrac au printemps.',
  },
  {
    title: 'International de pétanque d’Espalion',
    text: 'Un événement convivial à vivre à quelques kilomètres de chez nous.',
  },
  {
    title: 'Rallye du Rouergue',
    text: 'Le rendez-vous automobile incontournable des passionnés.',
  },
  {
    title: 'Marché aux bestiaux de Laissac',
    text: 'Une visite étonnante, au plus près des traditions locales et du monde agricole.',
  },
];
