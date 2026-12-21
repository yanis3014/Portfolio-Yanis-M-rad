export type Text = { fr: string; en: string };

export type Project = {
  slug: string;
  name: string;
  year: number;
  kind: Text;
  /** Une phrase, compréhensible sans connaissances techniques. */
  summary: Text;
  need: Text;
  work: Text[];
  technologies: string[];
  /** Nombre d'images dans public/work/<slug>/, nommées 1.webp, 2.webp, ... */
  images: number;
  demo?: { url: string; label: Text };
  github?: string;
  /** Capture de la page entière (public/work/<slug>/page.webp), qui défile sur le site. */
  page?: { width: number; height: number };
};

const visit: Text = { fr: 'Visiter le site', en: 'Visit the site' };

export const projects: Project[] = [
  {
    slug: 'thomas-bouilhol',
    name: 'Thomas Bouilhol',
    year: 2026,
    kind: { fr: 'Site vitrine', en: 'Showcase site' },
    summary: {
      fr: 'Le site d’un maître fleuriste niçois : ses créations, son parcours et ses maisons.',
      en: 'The website of a master florist in Nice: his work, his career and his shops.',
    },
    need: {
      fr: 'Thomas Bouilhol fleurit des mariages, des hôtels et la cathédrale de Monaco. Il lui fallait un site à la hauteur de ce travail, qui laisse parler les photos et permette de le joindre tout de suite.',
      en: 'Thomas Bouilhol creates flowers for weddings, hotels and Monaco Cathedral. He needed a site worthy of that work, one that lets the photos speak and makes him easy to reach.',
    },
    work: [
      {
        fr: 'Une galerie en mosaïque qui respecte le format de chaque photo.',
        en: 'A mosaic gallery that respects the shape of every photo.',
      },
      {
        fr: 'Un parcours en frise et une page de références, de Cartier au Negresco.',
        en: 'A career timeline and a list of references, from Cartier to Le Negresco.',
      },
      {
        fr: 'Un logo redessiné en vectoriel et un référencement travaillé pour Nice et Monaco.',
        en: 'A logo redrawn as vector art, and search optimisation for Nice and Monaco.',
      },
      {
        fr: 'Un contact direct par téléphone, e-mail ou WhatsApp.',
        en: 'Direct contact by phone, email or WhatsApp.',
      },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    images: 3,
    page: { width: 1200, height: 5208 },
    demo: { url: 'https://www.thomasbouilhol.fr/', label: visit },
    github: 'https://github.com/yanis3014/thomas-bouilhol',
  },
  {
    slug: 'labo-stock',
    name: 'Labo Stock',
    year: 2026,
    kind: { fr: 'Application métier', en: 'Business app' },
    summary: {
      fr: 'L’application qui tient à jour le stock d’un laboratoire de la Faculté de Pharmacie de Monastir.',
      en: 'The app that keeps stock up to date for a laboratory at the Monastir Faculty of Pharmacy.',
    },
    need: {
      fr: 'L’inventaire du laboratoire vivait dans un fichier Excel. L’équipe voulait savoir ce qui reste, où c’est rangé et ce qui va périmer, sans tout ressaisir.',
      en: 'The laboratory kept its inventory in an Excel file. The team wanted to know what is left, where it is stored and what is about to expire, without retyping everything.',
    },
    work: [
      {
        fr: 'Un QR code par produit : on scanne avec le téléphone pour noter une entrée ou une sortie.',
        en: 'A QR code on every product: scan it with a phone to record stock in or out.',
      },
      {
        fr: 'Des alertes sur les péremptions, les ruptures et les stocks faibles.',
        en: 'Alerts for expiry dates, empty shelves and low stock.',
      },
      {
        fr: 'L’import du fichier Excel existant.',
        en: 'Import of the existing Excel file.',
      },
      {
        fr: 'Un accès réservé au personnel, avec un espace d’administration.',
        en: 'Staff-only access, with an administration area.',
      },
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'QR codes'],
    images: 1,
    demo: {
      url: 'https://fphm-stock-management.vercel.app/',
      label: { fr: 'Voir la page de connexion', en: 'See the sign-in page' },
    },
    github: 'https://github.com/yanis3014/fphm-stock-management',
  },
  {
    slug: 'grand-cafe-de-france',
    name: 'Grand Café de France',
    year: 2026,
    kind: { fr: 'Site vitrine', en: 'Showcase site' },
    summary: {
      fr: 'Un site commun pour les trois adresses d’un groupe de brasseries à Nice.',
      en: 'One website for the three addresses of a brasserie group in Nice.',
    },
    need: {
      fr: 'Trois établissements, trois ambiances, une seule maison. Le site devait présenter chaque adresse aux habitants comme aux touristes et donner envie de réserver.',
      en: 'Three venues, three moods, one house. The site had to introduce each address to locals and tourists alike and make them want to book.',
    },
    work: [
      { fr: 'Une entrée par établissement dès l’accueil.', en: 'A way into each venue from the home page.' },
      { fr: 'La carte consultable par catégorie, sans PDF.', en: 'A menu you browse by category, with no PDF.' },
      { fr: 'La galerie, l’histoire de la maison et la réservation.', en: 'The gallery, the story of the house and table booking.' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    images: 5,
    page: { width: 1200, height: 3958 },
    demo: { url: 'https://grand-cafe-de-france.vercel.app/', label: visit },
    github: 'https://github.com/yanis3014/GrandCafeDeFrance',
  },
  {
    slug: 'terrascape-azur',
    name: 'Terrascape',
    year: 2026,
    kind: { fr: 'Site vitrine', en: 'Showcase site' },
    summary: {
      fr: 'Le site d’une entreprise qui nettoie et entretient les terrasses de la Côte d’Azur.',
      en: 'The website of a company that cleans and maintains terraces on the French Riviera.',
    },
    need: {
      fr: 'Terrascape travaille pour des cafés, des hôtels et des restaurants, souvent internationaux. Il fallait expliquer clairement ses services et recevoir des demandes de devis.',
      en: 'Terrascape works for cafés, hotels and restaurants, many of them international. The site had to explain its services clearly and bring in quote requests.',
    },
    work: [
      { fr: 'Un site entièrement bilingue, français et anglais.', en: 'A fully bilingual site, in French and English.' },
      { fr: 'Des services expliqués étape par étape et la zone d’intervention.', en: 'Services explained step by step, and the area covered.' },
      { fr: 'Un formulaire de devis et un référencement local.', en: 'A quote form and local search optimisation.' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    images: 5,
    page: { width: 1200, height: 2717 },
    demo: { url: 'https://www.terrascape06.com/', label: visit },
    github: 'https://github.com/yanis3014/Terrascape-azur',
  },
  {
    slug: 'pharmathon-monastir',
    name: 'Pharmathon',
    year: 2025,
    kind: { fr: 'Inscriptions à une course', en: 'Race registration' },
    summary: {
      fr: 'Les inscriptions à la course et à la marche des 50 ans de la Faculté de Pharmacie de Monastir.',
      en: 'Registration for the run and walk marking 50 years of the Monastir Faculty of Pharmacy.',
    },
    need: {
      fr: 'Pour son cinquantenaire, la faculté organisait une course de 8 km et une marche de 4 km. Les organisateurs voulaient des inscriptions en ligne et la liste des participants au même endroit.',
      en: 'For its fiftieth anniversary the faculty held an 8 km run and a 4 km walk. The organisers wanted online registration and the list of participants in one place.',
    },
    work: [
      { fr: 'Un formulaire d’inscription qui vérifie les données saisies.', en: 'A registration form that checks what people enter.' },
      { fr: 'Un espace d’administration pour suivre et récupérer les inscrits.', en: 'An administration area to follow and export participants.' },
      { fr: 'Les informations pratiques et les sponsors de l’événement.', en: 'Practical information and the event’s sponsors.' },
    ],
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'],
    images: 3,
    demo: { url: 'https://marathon-marchaton-pharmacy.vercel.app/', label: visit },
    github: 'https://github.com/yanis3014/marathon-marchaton-pharmacy',
  },
  {
    slug: 'dinary-payment-app',
    name: 'Dinary',
    year: 2025,
    kind: { fr: 'Paiement mobile', en: 'Mobile payments' },
    summary: {
      fr: 'Une application de paiement par QR code pensée pour l’Algérie.',
      en: 'A QR code payment app designed for Algeria.',
    },
    need: {
      fr: 'Dinary réunit trois publics : les clients qui paient, les commerçants qui encaissent et l’équipe qui supervise. J’ai développé le backend qui relie les trois.',
      en: 'Dinary serves three groups: customers who pay, merchants who get paid and the team that oversees it all. I built the backend that connects them.',
    },
    work: [
      { fr: 'Le paiement par QR code et l’historique des transactions.', en: 'QR code payments and transaction history.' },
      { fr: 'La carte des commerçants à proximité.', en: 'A map of nearby merchants.' },
      { fr: 'Le parrainage et les récompenses par niveaux.', en: 'Referrals and tiered rewards.' },
      { fr: 'La vérification des commerçants et le suivi de l’activité côté équipe.', en: 'Merchant verification and activity tracking for the team.' },
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', 'Socket.io', 'React Native'],
    images: 7,
  },
  {
    slug: 'forum-recherche-monastir',
    name: 'Forum de la Recherche',
    year: 2025,
    kind: { fr: 'Plateforme d’événement', en: 'Event platform' },
    summary: {
      fr: 'Programme, ateliers et inscriptions payantes d’un forum scientifique.',
      en: 'Programme, workshops and paid registration for a scientific forum.',
    },
    need: {
      fr: 'La Faculté de Pharmacie de Monastir accueillait son 4e Forum de la Recherche. Participants, conférenciers et organisateurs avaient chacun besoin de leur propre espace.',
      en: 'The Monastir Faculty of Pharmacy was hosting its 4th Research Forum. Participants, speakers and organisers each needed their own space.',
    },
    work: [
      { fr: 'L’inscription en ligne et le suivi des paiements.', en: 'Online registration and payment tracking.' },
      { fr: 'Le programme et les ateliers, gérés par les organisateurs.', en: 'The programme and workshops, managed by the organisers.' },
      { fr: 'Les statistiques de présence pour les conférenciers.', en: 'Attendance figures for speakers.' },
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    images: 3,
    demo: { url: 'https://pharmacy-forum.vercel.app/', label: visit },
    github: 'https://github.com/yanis3014/pharmacy-forum',
  },
  {
    slug: 'nonogram-constraint-solver',
    name: 'Nonogrammes au CNRS',
    year: 2025,
    kind: { fr: 'Stage de recherche', en: 'Research internship' },
    summary: {
      fr: 'Un mois de stage au laboratoire I3S pour générer et résoudre des grilles logiques.',
      en: 'A one-month internship at the I3S laboratory, generating and solving logic grids.',
    },
    need: {
      fr: 'Un nonogramme est un dessin caché derrière des chiffres. Le stage cherchait à comprendre ce qui rend une grille difficile pour un ordinateur : sa taille, sa densité ou sa structure.',
      en: 'A nonogram is a picture hidden behind numbers. The internship set out to understand what makes a grid hard for a computer: its size, its density or its structure.',
    },
    work: [
      { fr: 'Un générateur de grilles, au hasard ou à partir d’une image.', en: 'A grid generator, random or starting from an image.' },
      { fr: 'Deux modèles de résolution par contraintes avec Choco-Solver, Regular et Ternaire.', en: 'Two constraint models built with Choco-Solver, Regular and Ternary.' },
      { fr: 'La mesure des temps de résolution selon la taille et la densité.', en: 'Solving times measured against size and density.' },
    ],
    technologies: ['Java', 'Choco-Solver'],
    images: 3,
  },
];

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Les projets montrés en grand, dans l'ordre, puis les autres. */
export const featured = ['thomas-bouilhol', 'labo-stock', 'grand-cafe-de-france', 'terrascape-azur'].map(
  (slug) => findProject(slug)!,
);
export const others = projects.filter((project) => !featured.includes(project));
