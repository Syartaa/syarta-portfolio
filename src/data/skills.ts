export type SkillGroup = {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Building with',
    skills: ['C#', '.NET', 'ASP.NET Core', 'React', 'TypeScript', 'Node.js', 'Flutter', 'Dart'],
  },
  {
    title: 'Data',
    skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'AI and integrations',
    skills: ['Deepgram', 'Groq', 'LLM workflows', 'Stripe', 'SignalR'],
  },
  {
    title: 'Shipping',
    skills: ['Docker', 'GitHub Actions', 'Vercel', 'Render'],
  },
]
