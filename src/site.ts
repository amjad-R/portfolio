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
