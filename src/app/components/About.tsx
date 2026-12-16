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
        
        <div className="glass-effect rounded-2xl p-8 md:p-12 shadow-lg">
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed text-center">
            I build <span className="text-primary-600 dark:text-primary-400 font-semibold">AI-first digital experiences</span> that make complex problems feel simple. With 15+ years of full-stack engineering experience, I bring together thoughtful product design, modern frontend systems, robust APIs, and data platforms to deliver reliable, intuitive software. I thrive in agile, cross-functional teams, guiding ideas from concept to impact. I also mentor colleagues and help build collaborative, supportive teams.
          </p>
          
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
