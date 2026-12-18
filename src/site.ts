// Everything that appears on more than one page lives here.

export const site = {
  name: 'Amjad Ben Essafi',
  role: 'AI evaluation engineer and full-stack developer',
  city: 'Agadir, Morocco',
  email: 'amjadbenessafi1@gmail.com',
  github: 'https://github.com/amjad-R',
  linkedin: 'https://www.linkedin.com/in/ben-essafi-amjad/',
  upwork: 'https://www.upwork.com/freelancers/~01d117e2b00a62bd55',
  // Put the two PDF files in public/cv/ under these names.
  cv: {
    ai: '/cv/Amjad-Ben-Essafi-AI-Evaluation.pdf',
    web: '/cv/Amjad-Ben-Essafi-Full-Stack-Developer.pdf',
  },
};

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const nav = [
  { href: '/ai-evaluation/', label: 'AI evaluation' },
  { href: '/web-development/', label: 'Web development' },
  { href: '/work/', label: 'Projects' },
];

export const navFr = [
  { href: '/fr/evaluation-ia/', label: 'Évaluation IA' },
  { href: '/fr/developpement-web/', label: 'Développement web' },
  { href: '/fr/projets/', label: 'Projets' },
];

// Pages that exist in both languages. Used for the language link and hreflang.
export const pairs: [string, string][] = [
  ['/', '/fr/'],
  ['/ai-evaluation/', '/fr/evaluation-ia/'],
  ['/web-development/', '/fr/developpement-web/'],
  ['/work/', '/fr/projets/'],
  ['/contact/', '/fr/contact/'],
];

export const caseStudies = [
  {
    href: '/work/agent-eval-tasks/',
    title: 'Evaluation tasks whose tests are proven before a model runs',
    kind: 'AI evaluation',
    summary:
      'Tasks for coding agents. Each ships with 6 to 13 deliberately wrong solutions, and CI shows the tests reject every one of them.',
  },
  {
    href: '/work/flask-teardown-review/',
    title: 'A Flask change that altered the exception callers receive',
    kind: 'Code review',
    summary:
      'Running the old and new code side by side showed a teardown error now arrives as an ExceptionGroup. The changelog did not say so.',
  },
  {
    href: '/work/riad-kakao-booking/',
    title: 'A riad booking site and the plugin its booking system lacked',
    kind: 'Web development',
    summary:
      'Room booking with a calendar, extras and a 30% deposit, plus a custom plugin for a nightly rate that depends on the number of adults.',
  },
  {
    href: '/work/rankup-site-performance/',
    title: 'An agency site that scores 97 on desktop and 100 for SEO',
    kind: 'Web development',
    summary:
      'A WordPress site with a page per service, a blog and a portfolio, tuned until PageSpeed Insights gave it 97 on desktop and 83 on mobile.',
  },
  {
    href: '/work/product-image-pipeline/',
    title: 'A workflow that fills a product catalogue with clean images',
    kind: 'Automation',
    summary:
      'An n8n workflow that finds an image for each product, removes the background, uploads it and marks the row. 50 products per run.',
  },
  {
    href: '/work/dirlbuzz/',
    title: 'Dirlbuzz, a marketplace for short promotional videos',
    kind: 'Web application',
    summary:
      'Creators sell video services priced per platform, businesses order and message them, and a support team approves each service. Laravel and MySQL.',
  },
];

export const notes = [
  {
    href: '/blog/a-test-proves-nothing-until-a-wrong-solution-fails-it/',
    title: 'A test proves nothing until a wrong solution fails it',
    summary:
      'A green test run shows the reference solution passes. It does not show the tests can tell right from wrong. Here is how I check that.',
  },
  {
    href: '/blog/what-a-git-history-rewrite-leaves-behind/',
    title: 'What a git history rewrite leaves behind',
    summary:
      'Rewriting branches is the easy part of removing a secret from a repository. Notes, tags, the stash and the reflogs are where it survives.',
  },
];

// The case studies themselves are in English. These are their French titles for the French pages.
export const caseStudiesFr = [
  {
    href: '/work/agent-eval-tasks/',
    title: "Des tâches d'évaluation dont les tests sont prouvés avant qu'un modèle ne s'y essaie",
    kind: 'Évaluation IA',
    summary:
      "Des tâches pour agents de code. Chacune est livrée avec 6 à 13 solutions volontairement fausses, et l'intégration continue montre que les tests les rejettent toutes.",
  },
  {
    href: '/work/flask-teardown-review/',
    title: "Un changement dans Flask qui modifie l'exception reçue par l'appelant",
    kind: 'Revue de code',
    summary:
      "En exécutant l'ancien et le nouveau code côte à côte, on voit qu'une erreur de teardown arrive maintenant sous forme d'ExceptionGroup. Le changelog ne le disait pas.",
  },
  {
    href: '/work/riad-kakao-booking/',
    title: 'Un site de réservation pour un riad, et le plugin qui manquait à son système de réservation',
    kind: 'Développement web',
    summary:
      "Réservation des chambres avec calendrier, options et acompte de 30 %, et un plugin sur mesure pour un tarif par nuit qui dépend du nombre d'adultes.",
  },
  {
    href: '/work/rankup-site-performance/',
    title: "Un site d'agence noté 97 sur ordinateur et 100 en SEO",
    kind: 'Développement web',
    summary:
      "Un site WordPress avec une page par service, un blog et un portfolio, optimisé jusqu'à obtenir 97 sur ordinateur et 83 sur mobile sur PageSpeed Insights.",
  },
  {
    href: '/work/product-image-pipeline/',
    title: 'Un workflow qui remplit un catalogue de produits avec des images propres',
    kind: 'Automatisation',
    summary:
      "Un workflow n8n qui trouve une image pour chaque produit, retire le fond, la met en ligne et marque la ligne. 50 produits par exécution.",
  },
  {
    href: '/work/dirlbuzz/',
    title: 'Dirlbuzz, une place de marché pour de courtes vidéos promotionnelles',
    kind: 'Application web',
    summary:
      "Les créateurs vendent des services vidéo avec un prix par plateforme, les entreprises commandent et leur écrivent, et une équipe valide chaque service. Laravel et MySQL.",
  },
];
