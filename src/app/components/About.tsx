import Image from 'next/image'
import Section from './ui/Section'

export default function About() {
  return (
    <Section id="about" className="bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="glass-effect rounded-2xl p-6 md:p-10 shadow-lg">
          <div className="grid items-center gap-8 md:grid-cols-[minmax(0,240px)_1fr] md:gap-10">
            <figure className="mx-auto w-full max-w-[240px]">
              <div className="overflow-hidden rounded-2xl border border-primary-200 bg-primary-50 p-1.5 dark:border-primary-800 dark:bg-gray-800">
                <Image
                  src="/venkat-portrait.png"
                  alt="Venkat Gupta, Lead Software Engineer"
                  width={434}
                  height={519}
                  sizes="(min-width: 768px) 240px, 80vw"
                  className="h-auto w-full rounded-xl"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <span className="block font-semibold text-gray-900 dark:text-white">Venkat Gupta</span>
                <span className="text-sm text-primary-700 dark:text-primary-400">Lead Software Engineer</span>
              </figcaption>
            </figure>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              I build <span className="text-primary-600 dark:text-primary-400 font-semibold">AI-first digital experiences</span> that make complex problems feel simple. With 15+ years of full-stack engineering experience, I bring together thoughtful product design, modern frontend systems, robust APIs, and data platforms to deliver reliable, intuitive software. I thrive in agile, cross-functional teams, guiding ideas from concept to impact. I also mentor colleagues and help build collaborative, supportive teams.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mt-8 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Years Experience</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">10+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Projects Completed</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">20+</div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Skills &amp; Tools</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
