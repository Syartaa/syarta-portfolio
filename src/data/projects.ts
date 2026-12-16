export type FeaturedProject = {
  id: string
  title: string
  subtitle: string
  description: string
  bullets: string[]
  tags: string[]
  image: string
  repoUrl: string
  demoUrl: string
}

export type BuildKind = 'web' | 'mobile'

export type MoreBuild = {
  id: string
  title: string
  description: string
  tags: string[]
  image: string
  href: string
  kind: BuildKind
  linkLabel: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'sales-qa',
    title: 'Sales QA Platform',
    subtitle: 'AI call quality assurance',
    description:
      'Sales teams review calls by hand, so most calls are never checked. I built a platform that takes a call recording, transcribes it with speaker separation and scores the conversation against a QA template the team can edit.',
    bullets: [
      'Upload a call recording',
      'Deepgram speech-to-text with speaker diarization',
      'LLM scoring with Groq against configurable templates',
      'Structured results per criterion',
    ],
    tags: ['React', 'TypeScript', 'ASP.NET Core 10', 'PostgreSQL', 'Deepgram', 'Groq', 'Docker'],
    image: '/projects/sales-qa.png',
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'claimlens',
    title: 'ClaimLens',
    subtitle: 'AI-assisted claim investigation',
    description:
      'Fact-checking means reading many sources and keeping track of which ones agree. ClaimLens pulls the claims out of an article, gathers supporting and contradicting sources, and explains its reasoning with a confidence score instead of a yes or no.',
    bullets: [
      'Extract claims from an article',
      'Compare supporting and contradicting evidence',
      'Transparent reasoning and confidence',
      'Async processing with a Python / FastAPI AI service',
    ],
    tags: ['React', 'TypeScript', 'ASP.NET Core 10', 'PostgreSQL', 'Python / FastAPI'],
    image: '/projects/claimlens.png',
    repoUrl: '',
    demoUrl: '',
  },
  {
    id: 'bookify',
    title: 'Bookify',
    subtitle: 'Library management system',
    description:
      'A library system where members search a public catalog, reserve a copy, and borrow or return it, while staff track overdue loans and fines.',
    bullets: [
      'Public catalog with search',
      'Holds, loans, renewals, and late fines',
      'Admin dashboard for overdue books and messages',
      'React, Node.js, MySQL, and JWT sign-in',
    ],
    tags: ['React', 'Node.js', 'MySQL', 'JWT'],
    image: '/projects/bookify.png',
    repoUrl: 'https://github.com/Syartaa/Bookify',
    demoUrl: '',
  },
]

export const moreBuilds: MoreBuild[] = [
  {
    id: 'chatapp',
    title: 'ChatApp',
    description: 'Real-time mobile chat with sign-in, conversations and instant message delivery.',
    tags: ['Flutter', 'Firebase'],
    image: '/projects/chatapp.png',
    href: 'https://github.com/Syartaa/chat_app',
    kind: 'mobile',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'raport-kerreve',
    title: 'Raport Kerreve',
    description: 'A mobile app for managing vehicle reports, records and their history.',
    tags: ['Flutter', 'Firebase'],
    image: '/projects/raport-kerreve.png',
    href: 'https://github.com/Syartaa/raport_veturave_app',
    kind: 'mobile',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'meals-app',
    title: 'Meals App',
    description: 'Browse recipes by category, filter them and save your favourites.',
    tags: ['Flutter'],
    image: '/projects/meals-app.png',
    href: 'https://github.com/Syartaa/meals_app',
    kind: 'mobile',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'quiz-app',
    title: 'Quiz App',
    description: 'A multiple-choice quiz with scoring and a results summary at the end.',
    tags: ['Flutter'],
    image: '/projects/quiz-app.png',
    href: 'https://github.com/Syartaa/quiz_app',
    kind: 'mobile',
    linkLabel: 'View on GitHub',
  },
  {
    id: 'petadoption',
    title: 'PetAdoption',
    description: 'A site for adopting animals, with an admin system for shelters to manage listings.',
    tags: ['React', 'ASP.NET API', 'ASP.NET MVC'],
    image: '/projects/petadoption.png',
    href: 'https://dev.azure.com/W23G77/W23G77',
    kind: 'web',
    linkLabel: 'View on Azure DevOps',
  },
  {
    id: 'beauty-store',
    title: 'Beauty e-commerce store',
    description: 'An online beauty shop with a product catalogue, cart and MySQL-backed orders.',
    tags: ['PHP', 'JavaScript', 'MySQL'],
    image: '/projects/beauty-store.png',
    href: 'https://github.com/Syartaa/Projekti-Web',
    kind: 'web',
    linkLabel: 'View on GitHub',
  },
]
