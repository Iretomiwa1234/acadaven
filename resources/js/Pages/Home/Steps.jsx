import { Search, CalendarCheck, Video, BarChart3 } from 'lucide-react'

const steps = [
  {
    icon: Search,
    title: 'Find',
    desc: 'Browse our curated list of top-tier tutors specialized in your curriculum.',
  },
  {
    icon: CalendarCheck,
    title: 'Book',
    desc: 'Select a slot that fits your schedule. No more back-and-forth emails.',
  },
  {
    icon: Video,
    title: 'Attend',
    desc: 'Join interactive, live 1-on-1 sessions from any device, anywhere.',
  },
  {
    icon: BarChart3,
    title: 'Track',
    desc: 'Monitor progress with detailed session reports and milestone tracking.',
  },
]

export default function Steps() {
  return (
    <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl text-[#1A744C] mb-3"
          >
            Academic excellence in four simple steps
          </h2>
          <p className="text-md mt-3 text-[18px] sm:text-[20px] text-[#8E8E93] leading-relaxed mx-auto">
            We've streamlined the journey to success so you can focus on what
            matters: learning.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="bg-white rounded-2xl py-10 px-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="mb-6 w-14 h-14 rounded-xl flex items-center justify-center shadow-sm"
                style={{ backgroundColor: '#F0F9F4' }}
              >
                <Icon size={32} className="text-[#1A744C]" strokeWidth={3} />
              </div>
              <div>
                <h6 className="text-gray-900 text-base mb-4">
                  <b>{title}</b>
                </h6>
                <p className="text-sm text-black leading-relaxed max-w-sm mx-auto">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
