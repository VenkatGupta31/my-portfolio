import { FiArrowDown, FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi'
import EngineeringIllustration from './EngineeringIllustration'

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 lg:pt-36 lg:pb-24">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-custom relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="animate-slide-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-800 dark:border-primary-800 dark:bg-primary-900/30 dark:text-primary-200">
              <span className="h-2 w-2 rounded-full bg-primary-500" aria-hidden="true" />
              Lead Software Engineer
            </div>
            <h1 className="mb-5 text-5xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-6xl xl:text-7xl">
              Venkat <span className="gradient-text">Gupta</span>
            </h1>
            <p className="mb-5 text-xl font-semibold leading-snug text-gray-800 dark:text-gray-100 sm:text-2xl">
              AI, scalable architecture and engineering leadership.
            </p>
            <p className="mb-7 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              I build intelligent software that makes complex problems feel simple, backed by 15+ years of full stack engineering.
            </p>
            <div className="mb-7 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-700">
                Explore my work <FiArrowRight aria-hidden="true" />
              </a>
              <a href="/Gundla-Venkateshwarlu-Lead-Software-Engineer-CV.pdf" download className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white/70 px-5 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-100 dark:hover:bg-gray-800">
                <FiDownload aria-hidden="true" /> Download CV
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-gray-600 dark:text-gray-300">
              <span className="inline-flex items-center gap-1.5"><FiMapPin aria-hidden="true" /> Hyderabad, India</span>
              <a href="https://www.linkedin.com/in/venkat-gupta/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary-600">
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
              <a href="https://github.com/VenkatGupta31" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary-600">
                <FiGithub aria-hidden="true" /> GitHub
              </a>
            </div>
          </div>
          <EngineeringIllustration />
        </div>
        <a href="#about" className="mt-12 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 dark:text-gray-400">
          <FiArrowDown aria-hidden="true" /> More about me
        </a>
      </div>
    </section>
  )
}
