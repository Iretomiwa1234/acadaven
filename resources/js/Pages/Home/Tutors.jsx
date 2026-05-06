import { Star, ArrowRight } from 'lucide-react'

import AdewaleImg from '../../../assets/adewale-taiwo-image.png'
import AladeImg from '../../../assets/dr-alade-precious.png'
import MaryImg from '../../../assets/oladare-mary.png'
import OlamideImg from '../../../assets/olamide.png'

const tutors = [
  {
    name: 'Adewale Taiwo',
    subject: 'Physics & Chemistry',
    rating: 5.0,
    desc: 'Prof in Physics & Chemistry. Expert in complex scientific concept.',
    price: '4000 EC',
    image: AdewaleImg,
  },
  {
    name: 'Dr. Alade Precious',
    subject: 'Mathematics',
    rating: 5.0,
    desc: 'Expert in Advanced Calculus and JAMB Mathematics prep.',
    price: '700 EC',
    image: AladeImg,
  },
  {
    name: 'Oladare Mary',
    subject: 'Further Mathematics',
    rating: 5.0,
    desc: 'Expert in Further Mathematics. First class graduate from UNILAG.',
    price: '2500 EC',
    image: MaryImg,
  },
  {
    name: 'Olamide',
    subject: 'English & Literature',
    rating: 5.0,
    desc: 'Expert in English & Literature. First class graduate.',
    price: '200 EC',
    image: OlamideImg,
  },
]

export default function Tutors() {
  return (
    <section
        id="tutors"
        className="py-20 bg-[#f6f8f6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#1A744C]">
              Learn from the best
            </h2>
            <p className="text-md mt-3 text-[18px] sm:text-[20px] text-[#8E8E93] leading-relaxed">
              Selected from the best universities globally
            </p>
          </div>

          <a
            href="#"
            className="hidden sm:flex items-center gap-1 text-md text-gray-500 hover:text-[#1A744C] underline underline-offset-4"
          >
            View All Tutors
            <ArrowRight size={14} />
          </a>
        </div>

        {/* Cards */}
        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory no-scrollbar">

            {tutors.map((tutor) => (
              <div
                key={tutor.name}
                className="min-w-[300px] max-w-[300px] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 snap-start"
              >
                {/* Image */}
                <div className="relative">
                  <img
                    src={tutor.image}
                    alt={tutor.name}
                    className="w-full h-[220px] object-cover"
                  />

                  <span className="absolute top-3 left-3 text-[11px] font-medium text-white px-3 py-1 rounded-full bg-black/70 backdrop-blur-sm">
                    {tutor.subject}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col gap-4">

                  {/* Name + Rating */}
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-[17px] text-gray-900">
                      {tutor.name}
                    </h3>

                    <div className="flex items-center gap-1 text-[#1A744C]">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-medium">
                        {tutor.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {tutor.desc}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-gray-200" />

                  {/* Bottom */}
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">
                        {tutor.price}

                      </p>
                      <p className="text-gray-400 font-normal">
                        {' '} / session
                      </p>
                    </div>

                    <button className="bg-[#1A744C] text-white text-xs font-semibold px-4 py-3 rounded-md hover:bg-[#155c3b] active:scale-95 transition">
                      BOOK SESSION
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Mobile Link */}
        <div className="sm:hidden mt-6 text-center">
          <a
            href="#"
            className="text-sm text-gray-600 underline underline-offset-4"
          >
            View All Tutors
          </a>
        </div>

      </div>
    </section>
  )
}
