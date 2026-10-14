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
      'Une maison de caractère pour se retrouver au calme, au cœur de la campagne aveyronnaise.',
    description:
      'Les Coquelicots offre un cadre lumineux et convivial pour profiter du paysage, des chemins de randonnée et des villages de caractère.',
    capacity: 'Jusqu’à 6 personnes',
    image:
      'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1200&q=85',
    alt: 'Maison en pierre entourée de verdure',
    features: ['3 chambres', 'Cuisine équipée', 'Jardin privé'],
  },
  {
    slug: 'paradis-des-oiseaux',
    name: 'Le Paradis des Oiseaux',
    kind: 'Gîte à Maymac',
    summary: 'Un cocon paisible ouvert sur la nature, idéal pour ralentir et respirer.',
    description:
      'Cette adresse pleine de charme mêle confort contemporain et authenticité, avec une vue douce sur les paysages du Rouergue.',
    capacity: 'Jusqu’à 4 personnes',
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=85',
    alt: 'Façade d’une maison de campagne',
    features: ['2 chambres', 'Terrasse', 'Vue campagne'],
  },
  {
    slug: 'gite-rodez',
    name: 'Gîte Rodez',
    kind: 'Gîte près de Rodez',
    summary:
      'Le point de départ parfait pour découvrir Rodez, Conques et les grands sites de l’Aveyron.',
    description:
      'Un hébergement pratique et chaleureux pour alterner visites culturelles, gourmandises locales et escapades en pleine nature.',
    capacity: 'Jusqu’à 2 personnes',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    alt: 'Intérieur lumineux d’un gîte',
    features: ['1 chambre', 'Parking privé', 'Proche des commerces'],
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
    title: 'Marché aux bestiaux de Laissac',
    text: 'Une visite étonnante, au plus près des traditions locales.',
  },
  { title: 'Rallye du Rouergue', text: 'Le rendez-vous automobile incontournable des passionnés.' },
  {
    title: 'Fêtes et marchés de producteurs',
    text: 'Des rencontres gourmandes pour goûter l’Aveyron authentique.',
  },
];
