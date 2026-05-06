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
                className="flex items-center gap-3 px-8 py-4 rounded-xl bg-black hover:bg-gray-900 transition shadow-lg border border-white/10"
                style={{ minWidth: '180px' }}
              >
                <svg viewBox="0 0 384 512" width="20" height="20" fill="currentColor">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                </svg>

                <div className="flex flex-col leading-tight">
                  <span className="text-[9px] mb-0.5 text-white/60 uppercase tracking-widest">
                    Download on the
                  </span>
                  <span className="text-base font-bold">App Store</span>
                </div>
              </a>

              {/* Google Play */}
              <a
                href="#"
                className="flex items-center gap-3 px-8 py-4 rounded-xl bg-black hover:bg-gray-900 transition shadow-lg border border-white/10"
                style={{ minWidth: '180px' }}
              >
                <svg viewBox="0 0 512 512" width="20" height="20" fill="currentColor">
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                </svg>

                <div className="flex flex-col leading-tight">
                  <span className="text-[9px] mb-0.5 text-white/60 uppercase tracking-widest">
                    Get it on
                  </span>
                  <span className="text-base font-bold">Google Play</span>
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