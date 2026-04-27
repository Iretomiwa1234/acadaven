import Play from '../../../assets/play.png'
import Ios from '../../../assets/ios.png'
import AppMockup from '../../../assets/learning-never-stop-img.png'

export default function AppDownload() {
  return (
    <section
      className="py-20 overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #1c6b3e 0%, #2d9e5f 40%, #c8a227 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-10 lg:px-24">

          {/* Left Content */}
          <div className="flex-1 text-white max-w-lg">

            <h2 className="text-[54px] sm:text-4xl font-bold mb-4">
              Learning never stops
            </h2>

            <p className="text-white/80 text-base leading-relaxed mb-10 text-[18px] sm:text-[20px]">
              Manage bookings, chat with tutors, and join video sessions from
              the palm of your hand. Available on iOS and Android.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">

              {/* App Store */}
              <a
                href="#"
                className="flex items-center gap-3 px-8 py-5 rounded-lg bg-black hover:bg-gray-900 transition"
                style={{ minWidth: '160px' }}
              >
                <img src={Ios} alt="iOS" width={15} />

                <div className="flex flex-col leading-tight">
                  <span className="text-[8px] mb-1 text-white/70 uppercase tracking-wider">
                    Download on the
                  </span>
                  <span className="text-sm font-bold">App Store</span>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 px-8 py-5 rounded-lg bg-black hover:bg-gray-900 transition"
                style={{ minWidth: '160px' }}
              >
                <img src={Play} alt="Google Play" width={12} />

                <div className="flex flex-col leading-tight">
                  <span className="text-[8px] mb-1 text-white/70 uppercase tracking-wider">
                    Get it on
                  </span>
                  <span className="text-sm font-bold">Google Play</span>
                </div>
              </a>

            </div>
          </div>

          {/* Right Image */}
          <div className="flex-shrink-0 hidden md:flex justify-center lg:justify-end">

            <div>
              <img
                src={AppMockup}
                alt="Acadaven mobile app"
                className="w-[450px] h-[450px] object-cover rounded-3xl"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}