import { FiActivity, FiLayers, FiSearch } from 'react-icons/fi'
import Section from './ui/Section'

const projects = [
  {
    title: 'Pill Vision',
    category: 'AI in healthcare',
    icon: FiActivity,
    theme: 'vision',
    description: 'AI powered pill counting integrated into the pharmacy dispensing workflow, with confidence safeguards and results visible to pharmacists.',
    contribution: 'Helped bring the model into the dispensing experience and surface its results for pharmacist review.',
    technologies: ['ONNX Runtime Web', 'TypeScript', 'React']
  },
  {
    title: 'Epiq Connect',
    category: 'Healthcare platform',
    icon: FiLayers,
    theme: 'platform',
    description: 'Led delivery across prescription and pharmacy operations, from clinic refill reminders to cancellation and refund workflows.',
    contribution: 'Led a small engineering team and built reminder services with clinic settings, scheduled delivery, and rollout controls.',
    technologies: ['NestJS', 'PostgreSQL', 'Next.js']
  },
  {
    title: 'PEI Network',
    category: 'Enterprise membership',
    icon: FiSearch,
    theme: 'network',
    description: 'Built search and discovery experiences for an alternative assets membership network, connecting members with relevant peers and content.',
    contribution: 'Developed member directory search, filters and connections using OpenSearch, NestJS and TanStack Query.',
    technologies: ['OpenSearch', 'NestJS', 'React']
  }
]

export default function Projects() {
  return (
    <Section id="projects" className="bg-gray-50 dark:bg-gray-900/50">
      <div className="mb-10 max-w-2xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-700 dark:text-primary-400">Selected work</p>
        <h2 className="mb-3 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">Featured engineering projects</h2>
        <p className="text-base leading-relaxed text-gray-600 dark:text-gray-300">A closer look at the platforms and workflows I have helped build and lead.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map(({ title, category, icon: Icon, theme, description, contribution, technologies }) => (
          <article key={title} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
            <div className={`project-art project-art-${theme}`} aria-hidden="true">
              <div className="project-art-icon"><Icon size={34} /></div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-400">{category}</p>
              <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{description}</p>
              <p className="mb-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300"><span className="font-semibold text-gray-800 dark:text-gray-100">My contribution</span><br />{contribution}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {technologies.map(technology => (
                  <span key={technology} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-800 dark:bg-primary-900/40 dark:text-primary-200">{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <a href="#experience" className="mt-8 inline-block font-semibold text-primary-700 hover:underline dark:text-primary-400">View professional experience →</a>
    </Section>
  )
}
