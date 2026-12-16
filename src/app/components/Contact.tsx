import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiDownload, FiCalendar } from 'react-icons/fi'
import Section from './ui/Section'

export default function Contact() {
  const meetingRequestHref = 'mailto:venky_leo31@outlook.com?subject=Request%20a%20meeting&body=Hi%20Venkat%2C%0A%0AI%27d%20like%20to%20schedule%20a%20conversation.%0A%0AA%20few%20times%20that%20work%20for%20me%3A%0A%0AMy%20time%20zone%3A%0A'

  const contactMethods = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'venky_leo31@outlook.com',
      href: 'mailto:venky_leo31@outlook.com',
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+91 90001 85868',
      href: 'tel:+919000185868',
      color: 'text-green-600 dark:text-green-400'
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Hyderabad, India',
      href: '#',
      color: 'text-red-600 dark:text-red-400'
    },
    {
      icon: FiLinkedin,
      label: 'LinkedIn',
      value: 'venkat-gupta',
      href: 'https://www.linkedin.com/in/venkat-gupta/',
      color: 'text-blue-500 dark:text-blue-300'
    },
    {
      icon: FiGithub,
      label: 'GitHub',
      value: 'VenkatGupta31',
      href: 'https://github.com/VenkatGupta31',
      color: 'text-gray-600 dark:text-gray-300'
    }
  ]

  return (
    <Section id="contact" className="bg-white dark:bg-gray-900">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Get In Touch
        </h2>
        <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-primary-400 to-primary-600 mx-auto rounded-full"></div>
        <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto text-sm md:text-base">
          Let&apos;s discuss how we can work together to bring your ideas to life
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {/* Contact Information */}
          <div className="space-y-6 md:space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Let&apos;s Connect
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                I&apos;m always open to discussing new opportunities, interesting projects, 
                or potential collaborations. Feel free to reach out through any of the 
                channels below.
              </p>
            </div>

            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : '_self'}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="flex items-center gap-4 p-4 rounded-xl glass-effect hover:shadow-lg transition-all duration-200 group"
                >
                  <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover:scale-110 transition-transform duration-200 ${method.color}`}>
                    <method.icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {method.label}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300 text-sm">
                      {method.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* CV and meeting options */}
          <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                <FiDownload className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                  Explore my experience
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-5">
                  Download my latest CV for a complete overview of my experience, skills, and career highlights.
                </p>
                <a
                  href="/Gundla-Venkateshwarlu-Lead-Software-Engineer-CV.pdf"
                  download="Gundla-Venkateshwarlu-Lead-Software-Engineer-CV.pdf"
                  className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-5 rounded-lg transition-colors shadow-md"
                >
                  <FiDownload className="w-4 h-4" />
                  Download CV
                </a>
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 my-8" />

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300">
                <FiCalendar className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Let&apos;s find a time to talk
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base leading-relaxed mb-5">
                  Send a meeting request with a few times that work for you and your time zone. We&apos;ll confirm a slot by email.
                </p>
                <a
                  href={meetingRequestHref}
                  className="inline-flex items-center justify-center gap-2 border border-primary-600 text-primary-700 dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 font-semibold py-3 px-5 rounded-lg transition-colors"
                >
                  <FiMail className="w-4 h-4" />
                  Request a meeting
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 md:mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          © {new Date().getFullYear()} Gundla Venkateshwarlu. All rights reserved.
        </p>
      </div>
    </Section>
  )
}
