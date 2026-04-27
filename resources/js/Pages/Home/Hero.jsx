import heroImage from '../../../assets/hero-image.png'

export default function Hero() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col-reverse md:flex-row items-center gap-16">

        {/* Left */}
        <div className="flex-1 max-w-xl">

          <h1 className="font-bold text-[42px] sm:text-[52px] lg:text-[62px] leading-[1.2] tracking-tight text-[#8E8E93]">
            Learn and Succeed
            <br />
            with <span className="text-[#1A744C]">expert</span>
            <br />
            tutors.
          </h1>

          <p className="mt-6 font-medium text-[18px] sm:text-[20px] text-[#8E8E93] leading-relaxed">
            Verified tutors. Structured learning. Proven results.<br />
            Join thousands of students achieving academic excellence
            through precision-guided pedagogy.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#tutors"
              className="px-10 py-5 text-sm font-medium rounded-lg text-white bg-[#1A744C] hover:bg-[#155c3b] active:scale-95 transition-all duration-200"
            >
              Find a Tutor
            </a>

            <a
              href="#"
              className="px-10 py-5 text-sm font-medium rounded-lg border-2 border-[#F29525] text-[#F29525] hover:bg-orange-50 active:scale-95 transition-all duration-200"
            >
              Become a Tutor
            </a>

          </div>
        </div>

        {/* Right */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="w-full max-w-lg">
            <img
              src={heroImage}
              alt="Student celebrating academic success"
              className="w-full h-[420px] object-cover rounded-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  )
}